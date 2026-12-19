import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { isNumber } from '@yaniverse/toolkit'

import { useLatest } from './use-latest.ts'
import { useUnmount } from './use-unmount.ts'

/**
 * useTimeout 配置项
 */
export interface UseTimeoutOptions {
  /**
   * 延迟时间，单位为毫秒。
   * 设为 0 或负数时不启动计时器。
   * @defaultValue `0`
   */
  timeout?: number
  /**
   * 是否为手动模式。
   * 开启后钩子不会自动启动计时器，
   * 需要通过 {@link UseTimeoutReturn.start} 手动启动。
   * @defaultValue `false`
   */
  manual?: boolean
}

/**
 * useTimeout 返回值
 */
export interface UseTimeoutReturn {
  /** 启动计时器。若已在运行则重新创建。 */
  start: () => void
  /** 停止计时器并清除定时器。 */
  stop: () => void
  /**
   * 动态更新延迟时间，若计时器正在运行则立即重启以应用新值。
   *
   * @param newTimeout - 新的延迟时间（毫秒）
   */
  setTimeout: (newTimeout: number) => void
  /** 计时器是否正在等待中。 */
  isPending: boolean
}

/**
 * 一次性定时器钩子，支持动态延迟、手动模式等。
 *
 * @param callback - 计时器到期时执行的回调函数
 * @param options - 配置项
 * @returns 控制函数与等待状态
 *
 * @example
 * ```tsx
 * // 基础用法
 * const { start, stop, isPending } = useTimeout(() => {
 *   console.log('done')
 * }, { timeout: 2000 })
 *
 * // 手动模式
 * const controller = useTimeout(
 *   () => resetState(),
 *   { timeout: 3000, manual: true }
 * )
 * ```
 */
export function useTimeout(callback: VoidFunction, options?: UseTimeoutOptions): UseTimeoutReturn {
  const { timeout: timeoutProp = 0, manual = false } = options ?? {}

  const callbackRef = useLatest(callback)

  const timerRef = useRef<ReturnType<typeof globalThis.setTimeout> | null>(null)
  const timeoutRef = useRef(timeoutProp)
  const isPendingRef = useRef(false)

  const [isPending, setIsPending] = useState(false)

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      globalThis.clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const startTimer = useCallback(() => {
    clearTimer()

    const currentTimeout = timeoutRef.current

    if (!isNumber(currentTimeout)) {
      throw new RangeError(`[useTimeout] 无效的延迟值: ${currentTimeout}`)
    }

    if (currentTimeout <= 0) return

    isPendingRef.current = true
    setIsPending(true)

    timerRef.current = globalThis.setTimeout(() => {
      isPendingRef.current = false
      setIsPending(false)
      timerRef.current = null
      callbackRef.current()
    }, currentTimeout)
  }, [clearTimer])

  const start = useCallback(() => {
    startTimer()
  }, [startTimer])

  const stop = useCallback(() => {
    clearTimer()
    isPendingRef.current = false
    setIsPending(false)
  }, [clearTimer])

  const setTimeoutValue = useCallback(
    (newTimeout: number) => {
      if (!isNumber(newTimeout)) {
        throw new RangeError(`[useTimeout] 无效的延迟值: ${newTimeout}`)
      }

      timeoutRef.current = newTimeout

      if (isPendingRef.current) {
        startTimer()
      }
    },
    [startTimer],
  )

  // ── 挂载时自动启动 ─────────────────────────────────────────────────────

  // biome-ignore lint/correctness/useExhaustiveDependencies: 仅挂载时执行
  useEffect(() => {
    if (!manual) {
      startTimer()
    }
  }, [])

  // ── 卸载时清理 ─────────────────────────────────────────────────────────

  useUnmount(() => {
    clearTimer()
  })

  return useMemo(
    () => ({
      start,
      stop,
      setTimeout: setTimeoutValue,
      isPending,
    }),
    [start, stop, setTimeoutValue, isPending],
  )
}
