import type { DebouncedFunction } from './debounce.ts'
import { debounce } from './debounce.ts'

export type ThrottleOptions = {
  /**
   * 是否在延迟开始时立即调用函数。
   * @defaultValue `true`
   */
  leading?: boolean
  /**
   * 是否在延迟结束后调用函数。
   * @defaultValue `true`
   */
  trailing?: boolean
  /**
   * 可选的 {@link AbortSignal} 对象，用于取消节流操作。
   */
  signal?: AbortSignal
}

export type ThrottledFunction<Args extends unknown[]> = DebouncedFunction<Args>

/**
 * 创建一个节流函数，在指定时间间隔内最多执行一次。
 *
 * 内部基于 {@link debounce} 的 `maxWait` 机制实现，
 * 保证连续触发时每个 `wait` 周期内至少执行一次。
 *
 * @typeParam Args - 目标函数的参数类型元组。
 * @param fn - 要节流的目标函数。
 * @param wait - 节流间隔时间（毫秒），默认 150。
 * @param options - 节流选项。
 * @returns 节流后的函数，附带 cancel、flush、isPending 方法。
 *
 * @example
 * ```ts
 * const throttledScroll = throttle(() => updatePosition(), 200)
 * window.addEventListener('scroll', throttledScroll)
 *
 * throttledScroll.cancel()
 * throttledScroll.flush()
 * ```
 */
export function throttle<Args extends unknown[]>(
  fn: (...args: Args) => void,
  wait = 150,
  options: ThrottleOptions = {},
): ThrottledFunction<Args> {
  if (!Number.isFinite(wait) || wait < 0) {
    throw new RangeError(`[throttle] 'wait' 必须是非负有限数值，收到: ${wait}`)
  }

  const { leading = true, trailing = true, signal } = options

  return debounce(fn, wait, {
    leading,
    trailing,
    maxWait: wait,
    ...(signal && { signal }),
  })
}
