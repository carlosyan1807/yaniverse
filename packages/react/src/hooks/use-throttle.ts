import { useEffect, useRef } from 'react'

import type { ThrottledFunction } from '@yaniverse/toolkit'
import { throttle } from '@yaniverse/toolkit'

import { useLatest } from './use-latest.ts'

export type UseThrottleOptions = {
  /**
   * 节流间隔时间（毫秒）。
   * @defaultValue `150`
   */
  wait?: number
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
}

/**
 * 返回一个节流后的回调函数，在指定时间间隔内最多执行一次。
 *
 * 组件卸载或选项变化时自动取消挂起的调用。
 * 回调始终指向最新传入的函数引用，无需手动维护依赖。
 *
 * @template Args - 回调函数的参数类型元组。
 * @param callback - 要节流的回调函数。
 * @param options - 节流选项。
 * @returns 节流后的函数，附带 cancel、flush、isPending 方法。
 *
 * @example
 * ```tsx
 * function ScrollTracker() {
 *   const throttledUpdate = useThrottle(() => {
 *     updatePosition(window.scrollY)
 *   }, { wait: 200 })
 *
 *   useEffect(() => {
 *     window.addEventListener('scroll', throttledUpdate)
 *     return () => window.removeEventListener('scroll', throttledUpdate)
 *   }, [throttledUpdate])
 *
 *   return null
 * }
 * ```
 */
export function useThrottle<Args extends unknown[]>(
  callback: (...args: Args) => void,
  options: UseThrottleOptions = {},
): ThrottledFunction<Args> {
  const { wait = 150, leading = true, trailing = true } = options

  const callbackRef = useLatest(callback)
  const throttledRef = useRef<ThrottledFunction<Args> | null>(null)
  const depsRef = useRef({ wait, leading, trailing })

  const depsChanged =
    depsRef.current.wait !== wait || depsRef.current.leading !== leading || depsRef.current.trailing !== trailing

  if (throttledRef.current === null || depsChanged) {
    throttledRef.current?.cancel()
    depsRef.current = { wait, leading, trailing }
    throttledRef.current = throttle<Args>((...args) => callbackRef.current(...args), wait, {
      leading,
      trailing,
    })
  }

  useEffect(() => {
    return () => {
      throttledRef.current?.cancel()
    }
  }, [])

  return throttledRef.current
}
