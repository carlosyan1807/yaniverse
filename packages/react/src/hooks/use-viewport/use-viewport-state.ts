import { useCallback, useRef, useSyncExternalStore } from 'react'

import type { ViewportCallback, ViewportChannel, ViewportSignals, ViewportState } from '@yaniverse/toolkit/browser'

import { useThrottle } from '../use-throttle.ts'
import { useResolvedChannels, viewportEmitter } from './shared.ts'

export type UseViewportStateOptions = {
  /**
   * 订阅的通道集合。省略或空数组时订阅全部 4 通道。
   *
   * 强烈建议显式订阅最小集合——`scroll` 通道高频通知会触发重渲染。
   * @defaultValue `['scroll', 'resize', 'orientation', 'visibility']`
   */
  channels?: ViewportChannel | ViewportChannel[]
  /**
   * 节流配置。控制 viewport 通知触发 React 重渲染的频率。
   *
   * - `false`（默认）：不节流，依赖 toolkit emitter 内部 rAF 合批
   *   （同帧多次事件只通知一次，每帧最多一次重渲染）
   * - `number`：按毫秒 throttle，使用 {@link useThrottle} 包装。
   *   适合 `scroll` 高频场景减少重渲染
   *
   * 需要按帧（vsync）节流的场景请直接使用 rafThrottle 工具包装回调，
   * viewport 不承担 rAF 节流语义——emitter 内部已对帧内频率归一。
   *
   * @defaultValue `false`
   */
  throttle?: number | false
  /**
   * throttle 模式。仅在 `throttle` 为 `number` 时生效。
   * @defaultValue `'trailing'`
   */
  throttleMode?: 'leading' | 'trailing' | 'both'
  /**
   * 是否在返回值中携带信号字段（`orientationCount` / `resizeCount` / `scrollCount` / `visibilityChangeCount`）。
   *
   * 默认关闭让浅比较成本更低；开启后返回类型附加单调递增计数，
   * 便于应用层做"事件计数"语义（如调试、埋点）。
   * @defaultValue `false`
   */
  includeSignals?: boolean
}

/**
 * 订阅 viewport 状态变化的 React 钩子（重渲染型）。
 *
 * 基于 {@link useSyncExternalStore}：viewport 通道变化时触发组件重渲染，
 * 返回当前 viewport 状态包。
 *
 * - **SSR 安全**：服务端渲染阶段 `getServerSnapshot` 返回 `null`，
 *   hydration 后首次 effect 触发订阅，状态切换为真实值（必然一次重渲染）。
 * - **按通道约束**：只有订阅通道的变化才触发重渲染。钩子仅在收到订阅通道的通知时
 *   推进对 React 可见的快照——未订阅通道（如 `scroll`）引起的全局状态变化，
 *   即使组件因他因重渲染也不会被 `useSyncExternalStore` 追赶渲染。
 * - **节流可配**：默认依赖 toolkit emitter 内部 rAF 合批；
 *   `throttle` 选项可叠加毫秒级 throttle 进一步降频。
 *   节流模式下仅节流回调真正触发时才推进对 React 可见的快照，
 *   避免节流窗口内组件因他因重渲染时被追赶渲染、绕过节流。
 * - **引用稳定**：emitter 通过 `isShallowEqual` 决定快照切换，
 *   状态未变时返回同一对象引用，React 不会重渲染。
 *
 * @param opts - 订阅选项
 * @returns 当前 viewport 状态；SSR 阶段返回 `null`。
 *   `includeSignals: true` 时返回类型收窄为附加计数信号字段的 {@link ViewportSignals}。
 *
 * @example
 * ```tsx
 * function ScrollIndicator() {
 *   const vp = useViewportState({ channels: 'scroll' })
 *   if (!vp) return null
 *   return <div>滚动方向：{vp.scrollDirection ?? '静止'}</div>
 * }
 *
 * function Layout() {
 *   const vp = useViewportState({ channels: 'resize' })
 *   if (!vp) return null
 *   return <div>视口：{vp.width} × {vp.height}</div>
 * }
 * ```
 */
export function useViewportState(opts: UseViewportStateOptions & { includeSignals: true }): ViewportSignals | null
export function useViewportState(opts?: UseViewportStateOptions): ViewportState | null
export function useViewportState(opts: UseViewportStateOptions = {}): ViewportState | ViewportSignals | null {
  const {
    channels: channelsOpt,
    throttle: throttleOpt = false,
    throttleMode = 'trailing',
    includeSignals = false,
  } = opts

  // opts 展开为原始值进 deps，避免 inline opts 导致高频重订阅。
  // channels 引用通过 useResolvedChannels 稳定化。
  const channels = useResolvedChannels(channelsOpt)

  const readLatest = useCallback(
    (): ViewportState | ViewportSignals =>
      includeSignals ? viewportEmitter.getSignals() : viewportEmitter.getSnapshot(),
    [includeSignals],
  )

  // 对 React 可见的已提交快照：仅在收到订阅通道通知（或节流回调触发）时推进。
  // 若 getSnapshot 直读 emitter 实时值：
  // 1. 非节流模式——emitter 快照是全局状态，未订阅通道（如 scroll）切换其引用后，
  //    组件一旦因他因重渲染，useSyncExternalStore 渲染期比较发现值变化即追赶渲染，
  //    按通道约束契约被击穿；
  // 2. 节流模式——节流窗口内追赶最新值，节流形同虚设。
  const committedRef = useRef<ViewportState | ViewportSignals | null>(null)

  // useThrottle 必须无条件调用（rules of hooks）。
  // throttleOpt 不是 number 时该 throttled 实例不会被实际使用，
  // 仅占位以满足 hook 顺序一致性。
  const onStoreChangeRef = useRef<() => void>(() => {})
  const throttledOnStoreChange = useThrottle(
    () => {
      committedRef.current = readLatest()
      onStoreChangeRef.current()
    },
    {
      wait: typeof throttleOpt === 'number' ? throttleOpt : 0,
      leading: throttleMode === 'leading' || throttleMode === 'both',
      trailing: throttleMode === 'trailing' || throttleMode === 'both',
    },
  )

  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      onStoreChangeRef.current = onStoreChange
      // （重）订阅时以当前值覆盖已提交快照：清除 includeSignals/channels 等
      // deps 变化后 ref 残留的旧形态值
      committedRef.current = readLatest()

      let wrappedOnChange: ViewportCallback<ViewportState>
      if (throttleOpt === false) {
        // 不节流；emitter 内部已 rAF 合批同帧多次事件。
        // 以 broadcast 载荷推进已提交快照——只有订阅通道的变化能推进对 React 可见的值
        wrappedOnChange = (state) => {
          committedRef.current = state
          onStoreChange()
        }
      } else {
        wrappedOnChange = throttledOnStoreChange
      }

      return viewportEmitter.subscribe(channels, wrappedOnChange, {
        includeSignals,
      })
    },
    [channels, includeSignals, throttleOpt, throttledOnStoreChange, readLatest],
  )

  const getSnapshot = useCallback((): ViewportState | ViewportSignals | null => {
    // 首次渲染早于 subscribe effect，??= 惰性填充真实值
    committedRef.current ??= readLatest()
    return committedRef.current
  }, [readLatest])

  const getServerSnapshot = useCallback((): null => null, [])

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
