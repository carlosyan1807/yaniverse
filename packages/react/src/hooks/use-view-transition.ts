import { useCallback, useMemo } from 'react'

import { isFunction } from '@yaniverse/toolkit'
import { entries } from '@yaniverse/toolkit/object'

import type { TargetElement } from '../utils/index.ts'
import { getTargetElement } from '../utils/index.ts'
import { warning } from '../utils/warning.ts'
import { useIsClient } from './use-is-client.ts'
import { useLatest } from './use-latest.ts'
import { useMediaQuery } from './use-media-query.ts'

/**
 * 一次 `startViewTransition` 调用的写入指令。
 *
 * 钩子只负责在过渡期间把指令写入目标元素（默认 `<html>`），并在过渡结束后对称清理；
 * 写什么、写几个、值是什么完全由调用方决定，钩子不预设任何动画名或呈现约定。
 * 具体动画样式由应用层自行准备的 CSS 驱动（读取这里的属性 / CSS 变量）。
 */
export interface StartViewTransitionParams {
  /**
   * 写入指令的目标元素。支持 `HTMLElement` / `SVGElement`、返回元素的函数或 React `RefObject`；
   * 留空则默认写入 `<html>`。
   * 元素级原生属性（如 `view-transition-name`）由调用方在 `mutate` / `onReady` 中自行操作 DOM。
   */
  target?: TargetElement
  /**
   * 写入目标元素的自定义 data 属性。键会自动补 `data-` 前缀
   * （传 `vt` 与 `data-vt` 等价，均写为 `data-vt`），过渡结束后恢复原有值。
   *
   * @example { appearance: 'dark', vt: 'circle' } → <html data-appearance="dark" data-vt="circle">
   */
  attributes?: Record<string, string>
  /**
   * 写入目标元素内联样式的 CSS 变量（键必须以 `--` 开头）。
   * 过渡结束后恢复原有值。常用于向 CSS 传递坐标等动画参数。
   *
   * @example { '--vt-x': '120px', '--vt-y': '64px' }
   */
  styleVars?: Record<`--${string}`, string>
  /**
   * 透传原生 `document.startViewTransition({ types })` 的分类标签数组。
   * 仅 Chromium 119+ 支持，用于 `::view-transition-group(*.<type>)` 分类动画；
   * 不支持的浏览器会回退为普通过渡。
   */
  types?: string[]
}

/**
 * 一次视图过渡的生命周期句柄。
 *
 * 字段对应原生 `ViewTransition` 对象的能力；当浏览器不支持或降级时，
 * 所有 Promise 会随 `mutate` 真实完成而 resolve，`skip` 为空操作。
 */
export interface ViewTransitionHandle {
  /** `updateCallback`（`mutate`）自身完成的时机 */
  updateCallbackDone: Promise<void>
  /** 新旧快照均已捕获、动画即将播放的时机 */
  ready: Promise<void>
  /** 整个过渡（含动画）结束的时机 */
  finished: Promise<void>
  /** 跳过剩余动画，立即跳到终态 */
  skip: () => void
}

export interface UseViewTransitionOptions {
  /** 命中 `prefers-reduced-motion: reduce` 时跳过动画，默认 true */
  respectReducedMotion?: boolean
  /** `mutate` 执行超时时间(ms)，超时则调用 `skipTransition()` 跳过动画，默认 1000 */
  timeout?: number
  /** 动画即将播放时触发（内部自动读取最新引用，无需外部 `useLatest`） */
  onReady?: () => void
  /** 整个过渡结束时触发（清理属性之后，内部自动读取最新引用） */
  onFinished?: () => void
  /** `mutate` 自身完成时触发（内部自动读取最新引用） */
  onUpdateCallbackDone?: () => void
  /** 开发模式下输出调试日志，默认 false */
  debug?: boolean
}

export interface UseViewTransitionReturn {
  /** 浏览器是否支持 `document.startViewTransition`（顶层探测一次，SSR 下为 false） */
  isSupported: boolean
  /**
   * 在视图过渡中执行状态变更。
   *
   * 当环境不支持 `document.startViewTransition`（SSR、Safari/Firefox 等），
   * 或命中 reduce-motion 时，会直接同步执行 `mutate`，静默降级为无动画，
   * 并返回已按 `mutate` 真实完成时序 resolve 的句柄。
   *
   * 可在 `params` 中声明需要写入目标元素的 data 属性与 CSS 变量，由钩子负责写入与清理；
   * 元素级原生属性（如 `view-transition-name`）由调用方在 `mutate` / `onReady` 中自行操作 DOM。
   *
   * @param mutate - 需要包裹在过渡快照前后的 DOM/状态变更。
   *                 接收一个 `AbortSignal` 参数，超时或手动 `skip()` 时会触发 `abort`，
   *                 调用方可据此取消进行中的异步操作（如 `fetch`、`setTimeout` 等）。
   * @param params - 写入指令与可选的原生 `types` 分类标签
   * @returns 本次过渡的生命周期句柄
   * @example
   * const { start } = useViewTransition()
   * start(async (signal) => {
   *   await fetch('/api/theme', { method: 'POST', body: JSON.stringify({ theme: 'dark' }), signal })
   *   document.documentElement.setAttribute('data-theme', 'dark')
   * }, {
   *   attributes: { appearance: 'dark', vt: 'circle' },
   *   styleVars: { '--vt-x': `${e.clientX}px`, '--vt-y': `${e.clientY}px` },
   * })
   */
  start: (
    mutate: (signal: AbortSignal) => void | Promise<void>,
    params?: StartViewTransitionParams,
  ) => ViewTransitionHandle
}

const DEFAULT_TIMEOUT = 1000

/** 规范化 data 属性名：确保以 `data-` 前缀开头。 */
function toDataAttrName(name: string): string {
  return name.startsWith('data-') ? name : `data-${name}`
}

/**
 * 向目标元素写入过渡所需的 data 属性与 CSS 变量，并返回清理函数。
 * 清理函数会恢复元素原有的 attribute 值（若原有值为 null 则删除）与 CSS 变量值（若原有值为空则移除）。
 */
function applyTransitionStyle(
  element: HTMLElement | SVGElement,
  attributes?: Record<string, string>,
  styleVars?: Record<`--${string}`, string>,
): () => void {
  const originalAttrs = new Map<string, string | null>()
  const originalVars = new Map<string, string>()

  if (attributes) {
    for (const [key, value] of entries(attributes)) {
      const name = toDataAttrName(key)
      originalAttrs.set(name, element.getAttribute(name))
      element.setAttribute(name, value)
    }
  }
  if (styleVars) {
    for (const [name, value] of entries(styleVars)) {
      originalVars.set(name, element.style.getPropertyValue(name))
      element.style.setProperty(name, value)
    }
  }

  return () => {
    for (const [name, original] of originalAttrs) {
      if (original === null) {
        element.removeAttribute(name)
      } else {
        element.setAttribute(name, original)
      }
    }
    for (const [name, original] of originalVars) {
      if (original === '') {
        element.style.removeProperty(name)
      } else {
        element.style.setProperty(name, original)
      }
    }
  }
}

/**
 * 创建带超时的 AbortController，返回 { signal, stopTimer, abort }。
 * 超时触发时自动 abort 并执行 onTimeout 回调；调用 abort() 时清除定时器。
 */
function createAbortSignalWithTimeout(
  ms: number,
  onTimeout?: () => void,
): {
  signal: AbortSignal
  stopTimer: () => void
  abort: () => void
} {
  const controller = new AbortController()
  let timer: ReturnType<typeof globalThis.setTimeout> | undefined
  timer = globalThis.setTimeout(() => {
    timer = undefined
    controller.abort()
    onTimeout?.()
  }, ms)

  const stopTimer = () => {
    if (timer !== undefined) {
      globalThis.clearTimeout(timer)
      timer = undefined
    }
  }

  const abort = () => {
    stopTimer()
    controller.abort()
  }

  return { signal: controller.signal, stopTimer, abort }
}

/**
 * 提供封装原生 `document.startViewTransition` 的视图过渡能力。
 *
 * 覆盖原生 `ViewTransition` 的全部生命周期（`updateCallbackDone` / `ready` / `finished` / `skipTransition`），
 * 并支持向目标元素写入 data 属性与 CSS 变量、透传原生 `types` 分类、超时跳过与 reduce-motion 降级。
 * 钩子不预设任何动画风格——呈现完全由应用层准备的 CSS 决定。
 *
 * @param options - 降级、超时与生命周期回调等
 * @returns 包含 `isSupported` 与 `start` 的对象
 * @example
 * function ThemeToggle() {
 *   const { start } = useViewTransition()
 *   return (
 *     <button
 *       onClick={(e) =>
 *         start(() => setTheme('dark'), {
 *           styleVars: { '--vt-x': `${e.clientX}px`, '--vt-y': `${e.clientY}px` },
 *         })
 *       }
 *     >
 *       切换
 *     </button>
 *   )
 * }
 */
export function useViewTransition(options: UseViewTransitionOptions = {}): UseViewTransitionReturn {
  const isClient = useIsClient()
  const isReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)', false)
  const isReducedMotionRef = useLatest(isReducedMotion)

  const isSupported = useMemo(
    () => isClient && !!globalThis.document && isFunction(globalThis.document.startViewTransition),
    [isClient],
  )

  const optionsRef = useLatest(options)

  const start = useCallback(
    (
      mutate: (signal: AbortSignal) => void | Promise<void>,
      params?: StartViewTransitionParams,
    ): ViewTransitionHandle => {
      const log = (msg: string) => {
        if (optionsRef.current.debug) warning('useViewTransition', msg)
      }
      const attributes = params?.attributes
      const styleVars = params?.styleVars
      const types = params?.types

      // 降级路径：不支持 / 减少动态效果 → 直接执行，返回已 resolve 的句柄
      if (!isSupported || ((optionsRef.current.respectReducedMotion ?? true) && isReducedMotionRef.current)) {
        log(`过渡已跳过 (supported=${isSupported}, reducedMotion=${isReducedMotionRef.current})`)
        const controller = new AbortController()
        let timer: ReturnType<typeof globalThis.setTimeout> | undefined
        const timeout = optionsRef.current.timeout ?? DEFAULT_TIMEOUT
        if (timeout > 0) {
          timer = globalThis.setTimeout(() => {
            timer = undefined
            log('超时，已跳过')
            controller.abort()
          }, timeout)
        }
        const stopTimer = () => {
          if (timer !== undefined) {
            globalThis.clearTimeout(timer)
            timer = undefined
          }
        }
        const done = Promise.resolve(mutate(controller.signal))
          .then(() => {
            log('updateCallbackDone 完成')
            optionsRef.current.onUpdateCallbackDone?.()
            log('ready 就绪')
            optionsRef.current.onReady?.()
          })
          .finally(() => {
            stopTimer()
            log('finished 结束')
            optionsRef.current.onFinished?.()
          })
        return {
          updateCallbackDone: done,
          ready: Promise.resolve(),
          finished: done,
          skip: () => {
            stopTimer()
            if (!controller.signal.aborted) {
              log('已跳过')
              controller.abort()
            }
          },
        }
      }

      const target = getTargetElement(params?.target, globalThis.document.documentElement)
      const targetElement: (HTMLElement | SVGElement) | null =
        target instanceof HTMLElement || target instanceof SVGElement ? target : null

      if (targetElement === null) {
        log('目标元素解析为非可写元素或 null；attributes/styleVars 将被忽略')
      }

      // 先写入 attributes / styleVars，捕获旧快照；返回的 cleanup 会在 finished 时恢复原值
      const cleanupStyle = targetElement ? applyTransitionStyle(targetElement, attributes, styleVars) : () => {}

      if (types?.length) {
        log('提供了 types，浏览器不支持时会自动回退')
      }

      let skipped = false
      let transition: ViewTransition | undefined

      const { signal, stopTimer, abort } = createAbortSignalWithTimeout(
        optionsRef.current.timeout ?? DEFAULT_TIMEOUT,
        () => {
          // 超时：跳过动画（signal 已由 createAbortSignalWithTimeout abort）
          if (transition && isFunction(transition.skipTransition)) {
            skipped = true
            log('超时，已跳过')
            transition.skipTransition()
          }
        },
      )

      const update = async () => {
        await Promise.resolve(mutate(signal))
      }

      try {
        transition = globalThis.document.startViewTransition(types?.length ? { update, types } : { update })
      } catch {
        try {
          // 旧版浏览器不支持对象形式，回退到回调形式
          transition = globalThis.document.startViewTransition(update)
        } catch (error) {
          cleanupStyle()
          stopTimer()
          throw error
        }
      }

      void transition.updateCallbackDone.then(() => {
        log('updateCallbackDone 完成')
        optionsRef.current.onUpdateCallbackDone?.()
      })
      void transition.ready.then(() => {
        log('ready 就绪')
        optionsRef.current.onReady?.()
      })
      void transition.finished.finally(() => {
        log('finished 结束')
        cleanupStyle()
        stopTimer()
        optionsRef.current.onFinished?.()
      })

      return {
        updateCallbackDone: transition.updateCallbackDone,
        ready: transition.ready,
        finished: transition.finished,
        skip: () => {
          if (!skipped && transition && isFunction(transition.skipTransition)) {
            skipped = true
            log('已跳过')
            transition.skipTransition()
          }
          abort()
        },
      }
    },
    [isSupported],
  )

  return { isSupported, start }
}
