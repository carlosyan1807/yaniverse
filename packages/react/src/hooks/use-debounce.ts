import { useEffect, useRef } from 'react'

import type { DebouncedFunction } from '@yaniverse/toolkit'
import { debounce } from '@yaniverse/toolkit'

import { useLatest } from './use-latest.ts'

export type UseDebounceOptions = {
  /**
   * 延迟时间（毫秒）。
   * @defaultValue `150`
   */
  delay?: number
  /**
   * 是否在延迟开始时立即调用函数。
   * @defaultValue `false`
   */
  leading?: boolean
  /**
   * 是否在延迟结束后调用函数。
   * @defaultValue `true`
   */
  trailing?: boolean
  /**
   * 最大等待时间（毫秒）。连续触发时，保证在此时间内至少执行一次。
   */
  maxWait?: number
}

/**
 * 返回一个防抖后的回调函数，在最后一次调用后延迟指定时间再执行。
 *
 * 组件卸载或选项变化时自动取消挂起的调用。
 * 回调始终指向最新传入的函数引用，无需手动维护依赖。
 *
 * @template Args - 回调函数的参数类型元组。
 * @param callback - 要防抖的回调函数。
 * @param options - 防抖选项。
 * @returns 防抖后的函数，附带 cancel、flush、isPending 方法。
 *
 * @example
 * ```tsx
 * function SearchInput() {
 *   const debouncedSearch = useDebounce((value: string) => {
 *     fetchResults(value)
 *   }, { delay: 300 })
 *
 *   return <input onChange={(e) => debouncedSearch(e.target.value)} />
 * }
 * ```
 */
export function useDebounce<Args extends unknown[]>(
  callback: (...args: Args) => void,
  options: UseDebounceOptions = {},
): DebouncedFunction<Args> {
  const { delay = 150, leading = false, trailing = true, maxWait } = options

  const callbackRef = useLatest(callback)
  const debouncedRef = useRef<DebouncedFunction<Args> | null>(null)
  const depsRef = useRef({ delay, leading, trailing, maxWait })

  const depsChanged =
    depsRef.current.delay !== delay ||
    depsRef.current.leading !== leading ||
    depsRef.current.trailing !== trailing ||
    depsRef.current.maxWait !== maxWait

  if (debouncedRef.current === null || depsChanged) {
    debouncedRef.current?.cancel()
    depsRef.current = { delay, leading, trailing, maxWait }
    debouncedRef.current = debounce<Args>((...args) => callbackRef.current(...args), delay, {
      leading,
      trailing,
      ...(maxWait !== undefined && { maxWait }),
    })
  }

  useEffect(() => {
    return () => {
      debouncedRef.current?.cancel()
    }
  }, [])

  return debouncedRef.current
}
