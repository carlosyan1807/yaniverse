import { isShallowEqual } from '../../predicate/index.ts'
import { getDocument } from '../safe-dom/safe-document.ts'
import { getScreen } from '../safe-dom/safe-screen.ts'
import { getVisualViewport } from '../safe-dom/safe-visual-viewport.ts'
import { getWindow } from '../safe-dom/safe-window.ts'
import {
  getDpr,
  getOrientation,
  getOrientationAngle,
  getViewportHeight,
  getViewportWidth,
  getVisibility,
  getVisualViewportOffsetX,
  getVisualViewportOffsetY,
  getVisualViewportScale,
  getWindowScrollX,
  getWindowScrollY,
} from './adapters.ts'
import type { ScrollDirection } from './get-scroll-direction.ts'
import { computeScrollDirection } from './get-scroll-direction.ts'
import type {
  SubscribeOptions,
  ViewportCallback,
  ViewportChannel,
  ViewportEmitter,
  ViewportSignals,
  ViewportState,
} from './types.ts'

/**
 * 通道 → 原生事件挂载描述
 */
type ChannelWiring = {
  /** 在 store 上注册原生事件 listener；返回卸载函数 */
  setup: () => () => void
}

/**
 * 类型擦除后的内部回调容器（heterogeneous container 模式）。
 *
 * subscribe 对外通过重载按 `includeSignals` 收窄回调类型；
 * 但内部 Set 必须擦除为联合类型才能同质存储，
 * 必须强转——属 CONVENTIONS「绝对必要」场景。
 */
type StoredCallback = (state: ViewportState | ViewportSignals) => void

type SubscriptionEntry = {
  channels: Set<ViewportChannel>
  callback: StoredCallback
  includeSignals: boolean
}

/**
 * 创建一个 Viewport 监听器管理器。
 *
 * 基于 window / visualViewport / document / screen 的原生事件，
 * 提供 4 通道（scroll / resize / orientation / visibility）viewport 状态订阅。
 *
 * 设计要点：
 * - **工厂语义**：与 {@link createMediaQueryHelper} 家族对齐，
 *   调用方负责单例化（如 react 包内 `const emitter = createViewportEmitter()` 放模块级）。
 * - **引用计数**：每通道独立计数，首次订阅挂原生 listener，
 *   退订归零时自动摘除。多消费者共享同一原生事件。
 * - **rAF 合批**：原生事件触发仅标 dirty，rAF tick 里合批 broadcast；
 *   同帧多事件只通知一次；跨通道订阅者同帧去重（每个订阅者每帧至多一次回调）。
 *   回调内同步重入的事件不会被本帧吞掉——重新标 dirty 后下一帧通知。
 * - **状态量纲拆分**：`scrollX/Y/deltaX/dY` 走 `window.scrollX/Y`；
 *   `visualViewportOffsetX/Y` 走 `visualViewport.offsetLeft/Top`。
 * - **SSR 安全**：模块导入无副作用；首次 subscribe 在无 `window` 环境仍返回 unsubscribe noop，
 *   `getSnapshot()` 自动初始化，SSR 下返回占位快照（各 adapter 的保守默认值）。
 * - **dispose 不终态**：移除所有监听但实例可继续 subscribe（对齐 media-query 语义）。
 * - **safe-* 入口**：所有原生访问经 {@link getWindow} / {@link getDocument} /
 *   {@link getVisualViewport} / {@link getScreen}。
 *
 * @returns Viewport 监听器实例
 *
 * @example
 * ```ts
 * import { createViewportEmitter } from '@yaniverse/toolkit/browser'
 *
 * const viewport = createViewportEmitter()
 *
 * const stop = viewport.subscribe('scroll', (state) => {
 *   console.log(state.scrollY, state.scrollDirection, state.scrollDeltaY)
 * })
 *
 * // 退订
 * stop()
 *
 * // 全局生命周期清理（一般应用无需调用）
 * viewport.dispose()
 * ```
 */
export function createViewportEmitter(): ViewportEmitter {
  /** 每通道的订阅集合（共享同一入口实例） */
  const channelSubscribers = new Map<ViewportChannel, Set<SubscriptionEntry>>()
  /** 每通道挂载的原生 listener 卸载函数 */
  const channelDetach = new Map<ViewportChannel, () => void>()
  /** rAF 当前帧的 dirty 通道集合 */
  const dirtyChannels = new Set<ViewportChannel>()
  /** rAF 调度标记；`null` 表示未调度，非 `null` 表示已排队 */
  let rafId: number | null = null

  /** 当前快照缓存；引用稳定直到下次状态变更触发替换 */
  let cachedSnapshot: ViewportState | null = null
  let cachedSignals: ViewportSignals | null = null

  /** 信号计数（始终维护，仅按 opts 决定是否暴露） */
  const signals = { orientationCount: 0, resizeCount: 0, scrollCount: 0, visibilityChangeCount: 0 }

  // ---- 初始化与计算 ----

  /** 高精度时间戳；无 `performance` 的环境退化为 `Date.now()` */
  const now = (): number => (typeof globalThis.performance !== 'undefined' ? globalThis.performance.now() : Date.now())

  /** 构造初始快照并同步填充信号缓存，返回纯快照（保证首次 `getSnapshot()` 与后续引用同源） */
  const initializeState = (): ViewportState => {
    const snapshot: ViewportState = {
      width: getViewportWidth(),
      height: getViewportHeight(),
      scrollX: getWindowScrollX(),
      scrollY: getWindowScrollY(),
      scrollDeltaX: 0,
      scrollDeltaY: 0,
      scrollDirection: null,
      isHorizontalScroll: false,
      visualViewportOffsetX: getVisualViewportOffsetX(),
      visualViewportOffsetY: getVisualViewportOffsetY(),
      scale: getVisualViewportScale(),
      orientation: getOrientation(),
      orientationAngle: getOrientationAngle(),
      visibility: getVisibility(),
      dpr: getDpr(),
      timestamp: now(),
    }
    cachedSnapshot = snapshot
    cachedSignals = { ...snapshot, ...signals }
    return snapshot
  }

  /** 确保快照已初始化；返回当前快照（初始化后必非 null，供调用方免断言使用） */
  const ensureInitialized = (): ViewportState => {
    const cached = cachedSnapshot
    if (cached !== null) return cached
    return initializeState()
  }

  /**
   * 计算下一帧快照（不触碰缓存）。
   *
   * timestamp 占位沿用上一快照的值：若本帧其余字段均未变，
   * 浅比较才能通过、快照引用保持稳定；真实变化时由 {@link trySwapSnapshot} 写入变化时刻。
   */
  const computeNextState = (): ViewportState => {
    const prev = cachedSnapshot
    const scrollX = getWindowScrollX()
    const scrollY = getWindowScrollY()
    const deltaX = prev ? scrollX - prev.scrollX : 0
    const deltaY = prev ? scrollY - prev.scrollY : 0
    const prevDirection: ScrollDirection = prev ? prev.scrollDirection : null

    return {
      width: getViewportWidth(),
      height: getViewportHeight(),
      scrollX,
      scrollY,
      scrollDeltaX: deltaX,
      scrollDeltaY: deltaY,
      scrollDirection: computeScrollDirection(prevDirection, deltaY),
      isHorizontalScroll: deltaX !== 0,
      visualViewportOffsetX: getVisualViewportOffsetX(),
      visualViewportOffsetY: getVisualViewportOffsetY(),
      scale: getVisualViewportScale(),
      orientation: getOrientation(),
      orientationAngle: getOrientationAngle(),
      visibility: getVisibility(),
      dpr: getDpr(),
      timestamp: prev ? prev.timestamp : now(),
    }
  }

  /**
   * 状态变化时切换快照引用并写入「最后变化时刻」；未变则保持原引用。
   *
   * @returns 是否发生了快照切换
   */
  const trySwapSnapshot = (next: ViewportState): boolean => {
    if (cachedSnapshot === null || !isShallowEqual(cachedSnapshot, next)) {
      next.timestamp = now()
      cachedSnapshot = next
      return true
    }
    return false
  }

  // ---- broadcast ----

  const flushDirty = (): void => {
    rafId = null
    if (cachedSnapshot === null) return

    const next = computeNextState()
    // 状态未变 → cachedSnapshot 引用稳定（timestamp 占位不参与时钟漂移），
    // 纯状态消费者（useSyncExternalStore getSnapshot）因引用相等跳过重渲染
    trySwapSnapshot(next)
    // 本帧必有计数递增（markChannel 先递增后才调度 flush，四通道皆然），
    // 故无论状态是否变化都重建信号包：状态未变时 includeSignals 消费者也不丢计数
    // （bfcache pageshow 场景：visibilityChangeCount +1 但状态字段未变）。
    cachedSignals = { ...cachedSnapshot, ...signals }
    const state = cachedSnapshot
    const stateWithSignals = cachedSignals
    if (!state || !stateWithSignals) return

    // 快照 + clear 前置：回调内同步重入的事件（如回调中 dispatchEvent）
    // 会重新标 dirty 并调度新 flush；若在 broadcast 后才 clear，
    // 这些标记会被本帧吞掉——状态静默更新而订阅者零通知
    const channels = Array.from(dirtyChannels)
    dirtyChannels.clear()

    // 跨 dirty 通道收集订阅者并去重：多通道订阅者在多通道同帧 dirty 时
    // 只通知一次（回调不携带通道信息，同载荷重复调用是纯冗余）。
    // 先收集再调用：订阅者在回调中退订/新订阅不影响本次遍历。
    const notified = new Set<SubscriptionEntry>()
    for (const channel of channels) {
      const set = channelSubscribers.get(channel)
      if (!set) continue
      for (const entry of set) notified.add(entry)
    }
    // 状态未变时纯状态消费者拿到的对象引用不变，不会触发重渲染；
    // includeSignals 消费者拿到重建后的信号包（计数已递增）——这是按通道约束契约。
    for (const entry of Array.from(notified)) {
      entry.callback(entry.includeSignals ? stateWithSignals : state)
    }
  }

  const scheduleFlush = (channel: ViewportChannel): void => {
    // 任意通道触发前先确保快照已初始化：
    // 否则 flushDirty 会因 cachedSnapshot === null 提前 return，
    // 错过首次 broadcast。与 media-query「watch 时同步状态」语义对齐。
    ensureInitialized()
    dirtyChannels.add(channel)
    if (rafId !== null) return
    if (typeof globalThis.requestAnimationFrame === 'function') {
      rafId = globalThis.requestAnimationFrame(flushDirty)
    } else if (typeof globalThis.queueMicrotask === 'function') {
      // 无 rAF 环境（旧浏览器或测试），下一 microtask 触发
      rafId = 0
      globalThis.queueMicrotask(flushDirty)
    } else {
      rafId = 0
      Promise.resolve().then(flushDirty)
    }
  }

  // ---- 通道原生 wiring ----

  const markChannel = (channel: ViewportChannel): void => {
    if (channel === 'scroll') signals.scrollCount++
    else if (channel === 'resize') signals.resizeCount++
    else if (channel === 'visibility') signals.visibilityChangeCount++
    else signals.orientationCount++
    scheduleFlush(channel)
  }

  const createChannelWiring = (channel: ViewportChannel): ChannelWiring => {
    switch (channel) {
      case 'scroll': {
        const onWindowScroll = (): void => markChannel('scroll')
        const onVisualViewportScroll = (): void => markChannel('scroll')
        return {
          setup: () => {
            const win = getWindow()
            const vv = getVisualViewport()
            win?.addEventListener?.('scroll', onWindowScroll, { passive: true })
            vv?.addEventListener?.('scroll', onVisualViewportScroll, { passive: true })
            return () => {
              win?.removeEventListener?.('scroll', onWindowScroll)
              vv?.removeEventListener?.('scroll', onVisualViewportScroll)
            }
          },
        }
      }
      case 'resize': {
        // resize 通道由 window resize + visualViewport.resize 共同驱动：
        // vv.resize 必须挂在本通道 wiring 上，resize-only 订阅者才能收到
        // VKBD 弹起 / pinch zoom 等移动端关键信号（不与 scroll 通道耦合）
        const onWindowResize = (): void => markChannel('resize')
        const onVisualViewportResize = (): void => markChannel('resize')
        return {
          setup: () => {
            const win = getWindow()
            const vv = getVisualViewport()
            win?.addEventListener?.('resize', onWindowResize)
            vv?.addEventListener?.('resize', onVisualViewportResize, { passive: true })
            return () => {
              win?.removeEventListener?.('resize', onWindowResize)
              vv?.removeEventListener?.('resize', onVisualViewportResize)
            }
          },
        }
      }
      case 'orientation': {
        let lastType: string | null = null
        const readType = (): string | null => getScreen()?.orientation?.type ?? null
        const onOrientationChange = (): void => {
          const next = readType()
          // 去重：双事件源（screen.orientation.change + window.orientationchange）
          // 通过类型比对避免一次 frame 双通知
          if (next !== null && next === lastType) return
          lastType = next
          markChannel('orientation')
        }
        return {
          setup: () => {
            const win = getWindow()
            const screenOrientation = getScreen()?.orientation
            win?.addEventListener?.('orientationchange', onOrientationChange)
            screenOrientation?.addEventListener?.('change', onOrientationChange)
            return () => {
              win?.removeEventListener?.('orientationchange', onOrientationChange)
              screenOrientation?.removeEventListener?.('change', onOrientationChange)
            }
          },
        }
      }
      case 'visibility': {
        const onVisibilityChange = (): void => markChannel('visibility')
        const onPageShow = (e: Event): void => {
          // pageshow 事件原生是 PageTransitionEvent，含 persisted: boolean。
          // EventListener 签名要求 (e: Event)，通过 'persisted' in e 做运行时收窄，
          // 避免 as 强转。
          if ('persisted' in e && (e as Event & { persisted: unknown }).persisted) {
            markChannel('visibility')
          }
        }
        return {
          setup: () => {
            const win = getWindow()
            const doc = getDocument()
            doc?.addEventListener?.('visibilitychange', onVisibilityChange)
            win?.addEventListener?.('pageshow', onPageShow)
            return () => {
              doc?.removeEventListener?.('visibilitychange', onVisibilityChange)
              win?.removeEventListener?.('pageshow', onPageShow)
            }
          },
        }
      }
    }
  }

  // ---- 通道挂/摘 ----

  const ensureChannelAttached = (channel: ViewportChannel): void => {
    if (channelDetach.has(channel)) return
    if (getWindow() === undefined) return // SSR：不挂
    const wiring = createChannelWiring(channel)
    const detach = wiring.setup()
    channelDetach.set(channel, detach)
  }

  const detachChannelIfIdle = (channel: ViewportChannel): void => {
    const set = channelSubscribers.get(channel)
    if (set && set.size > 0) return
    const detach = channelDetach.get(channel)
    if (detach) {
      detach()
      channelDetach.delete(channel)
    }
  }

  // ---- subscribe / unsubscribe ----

  const subscribe = (
    channels: ViewportChannel | ViewportChannel[],
    callback: ViewportCallback<ViewportState> | ViewportCallback<ViewportSignals>,
    opts: SubscribeOptions = {},
  ): (() => void) => {
    const { immediate = false, includeSignals = false } = opts
    const channelList = Array.isArray(channels) ? channels : [channels]
    const entry: SubscriptionEntry = {
      channels: new Set(channelList),
      // 异质容器类型擦除：对外重载收窄的精确回调类型在此擦除为联合类型
      callback: callback as unknown as StoredCallback,
      includeSignals,
    }

    const isSSR = getWindow() === undefined
    if (!isSSR) {
      for (const ch of channelList) {
        let set = channelSubscribers.get(ch)
        if (!set) {
          set = new Set()
          channelSubscribers.set(ch, set)
        }
        set.add(entry)
        ensureChannelAttached(ch)
      }
    }

    if (immediate) {
      // SSR 下拿到的是占位快照（各 adapter 返回保守默认值），而非 null
      entry.callback(includeSignals ? getSignals() : getSnapshot())
    }

    let cancelled = false
    return () => {
      if (cancelled) return
      cancelled = true
      for (const ch of entry.channels) {
        const set = channelSubscribers.get(ch)
        if (!set) continue
        set.delete(entry)
        if (set.size === 0) {
          channelSubscribers.delete(ch)
          detachChannelIfIdle(ch)
        }
      }
    }
  }

  // ---- 查询 ----

  const getSnapshot = (): ViewportState => ensureInitialized()

  const getSignals = (): ViewportSignals => {
    const cached = cachedSignals
    if (cached !== null) return cached
    initializeState()
    // cachedSignals 由 initializeState 同步赋值必非 null；TS 无法跨闭包函数调用收窄
    return cachedSignals as ViewportSignals
  }

  const getListenerCount = (channel: ViewportChannel): number => channelSubscribers.get(channel)?.size ?? 0

  // ---- dispose ----

  const dispose = (): void => {
    for (const detach of channelDetach.values()) detach()
    channelDetach.clear()
    channelSubscribers.clear()
    dirtyChannels.clear()
    if (rafId !== null && typeof globalThis.cancelAnimationFrame === 'function') {
      globalThis.cancelAnimationFrame(rafId)
    }
    rafId = null
    cachedSnapshot = null
    cachedSignals = null
    signals.orientationCount = 0
    signals.resizeCount = 0
    signals.scrollCount = 0
    signals.visibilityChangeCount = 0
  }

  return { subscribe, getSnapshot, getSignals, getListenerCount, dispose }
}
