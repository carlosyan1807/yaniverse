import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { isNumber } from '@yaniverse/toolkit'

import { useLatest } from './use-latest.ts'
import { useUnmount } from './use-unmount.ts'
/**
 * useInterval 配置项
 */
export interface UseIntervalOptions {
  /**
   * 定时间隔，单位为毫秒。
   * 设为 0 或负数时停止计时器。
   * @defaultValue `0`
   */
  interval?: number
  /**
   * 是否在组件挂载后立即执行第一次回调。
   * 当 {@link manual} 为 true 时此选项不生效。
   * @defaultValue `false`
   */
  immediate?: boolean
  /**
   * 是否为手动模式。
   * 开启后钩子不会自动启动计时器，也不会执行立即回调，
   * 需要通过 {@link UseIntervalReturn.start} 手动启动。
   * @defaultValue `false`
   */
  manual?: boolean
  /**
   * 自定义错误处理器。
   * 未提供时回调执行错误将直接抛出。
   */
  onError?: (error: Error) => void
}

/**
 * useInterval 返回值
 */
export interface UseIntervalReturn {
  /** 启动计时器。若已运行则重新创建。 */
  start: () => void
  /** 停止计时器并清除定时器。 */
  stop: () => void
  /**
   * 动态更新定时间隔，若计时器正在运行则立即生效。
   *
   * @param newInterval - 新的间隔时间（毫秒）
   */
  setInterval: (newInterval: number) => void
  /** 计时器是否正在运行。 */
  isRunning: boolean
}

/**
 * 高级定时器钩子，支持动态间隔、手动模式、错误处理等。
 *
 * @param callback - 每次定时触发时执行的回调函数
 * @param options - 配置项
 * @returns 控制函数与运行状态
 *
 * @example
 * ```tsx
 * // 基础用法
 * const { start, stop, isRunning } = useInterval(() => {
 *   console.log('tick')
 * }, { interval: 1000 })
 *
 * // 手动模式 + 立即执行
 * const controller = useInterval(
 *   () => fetchData(),
 *   { interval: 5000, manual: true, immediate: true }
 * )
 * ```
 */
export function useInterval(callback: VoidFunction, options?: UseIntervalOptions): UseIntervalReturn {
  const { interval: intervalProp = 0, immediate = false, manual = false, onError } = options ?? {}

  // 通过 useLatest 保持回调的最新引用，避免闭包陷阱。
  // 这与 React RFC useEvent 的语义一致：引用始终最新，但不触发 effect 重建。
  const callbackRef = useLatest(callback)
  const onErrorRef = useLatest(onError)

  // 内部可变状态（ref），在 setInterval 回调中读取以避免依赖链重建。
  const timerRef = useRef<ReturnType<typeof globalThis.setInterval> | null>(null)
  const intervalRef = useRef(intervalProp)
  const isRunningRef = useRef(false)

  // 响应式状态，暴露给消费者以驱动渲染。
  const [isRunning, setIsRunning] = useState(false)

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      globalThis.clearInterval(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const executeCallback = useCallback(() => {
    try {
      callbackRef.current()
    } catch (error) {
      const err = error instanceof Error ? error : new Error(String(error))
      if (onErrorRef.current) {
        onErrorRef.current(err)
      } else {
        throw err
      }
    }
  }, [])

  const startTimer = useCallback(() => {
    clearTimer()

    const currentInterval = intervalRef.current

    if (!isNumber(currentInterval)) {
      throw new RangeError(`[useInterval] 无效的间隔值: ${currentInterval}`)
    }

    if (currentInterval <= 0) return

    isRunningRef.current = true
    setIsRunning(true)

    timerRef.current = globalThis.setInterval(executeCallback, currentInterval)
  }, [clearTimer, executeCallback])

  // ── 控制函数（均为稳定引用）──────────────────────────────────────────

  const start = useCallback(() => {
    startTimer()
  }, [startTimer])

  const stop = useCallback(() => {
    clearTimer()
    isRunningRef.current = false
    setIsRunning(false)
  }, [clearTimer])

  const setIntervalValue = useCallback(
    (newInterval: number) => {
      if (!isNumber(newInterval)) {
        throw new RangeError(`[useInterval] 无效的间隔值: ${newInterval}`)
      }

      intervalRef.current = newInterval

      // 若计时器正在运行则立即重启以应用新间隔。
      if (isRunningRef.current) {
        startTimer()
      }
    },
    [startTimer],
  )

  // ── 同步 interval prop 变更 ────────────────────────────────────────────

  useEffect(() => {
    intervalRef.current = intervalProp

    if (isRunningRef.current) {
      startTimer()
    }
  }, [intervalProp, startTimer])

  // ── 挂载时自动启动 ─────────────────────────────────────────────────────

  // biome-ignore lint/correctness/useExhaustiveDependencies: 仅挂载时执行
  useEffect(() => {
    if (!manual) {
      if (immediate) {
        executeCallback()
      }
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
      setInterval: setIntervalValue,
      isRunning,
    }),
    [start, stop, setIntervalValue, isRunning],
  )
}
