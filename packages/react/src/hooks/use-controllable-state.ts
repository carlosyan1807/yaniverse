import { useCallback, useState } from 'react'

import { useLatest } from './use-latest.ts'

/**
 * {@link useControllableState} 配置项。
 *
 * @typeParam T - 状态值的类型
 */
export interface UseControllableStateOptions<T> {
  /**
   * 受控值。传入时组件处于受控模式，状态由外部完全决定，
   * 内部不再维护副本，仅在变化时回调 {@link onChange}。
   */
  value?: T | undefined
  /**
   * 非受控模式下的初始值。受控模式下忽略。
   */
  defaultValue: T
  /**
   * 状态变化回调。受控与非受控模式均会在状态更新时调用。
   */
  onChange?: ((value: T) => void) | undefined
}

/**
 * {@link useControllableState} 返回值。
 *
 * @typeParam T - 状态值的类型
 */
export type UseControllableStateReturn<T> = readonly [
  state: T,
  setState: (nextValue: T | ((previousValue: T) => T)) => void,
]

/**
 * 判定传入值是否为函数式更新器。
 *
 * @typeParam T - 状态值的类型
 * @param value - 候选值，可能是新状态或基于前值计算新状态的函数
 * @returns 当 `value` 为函数时返回 `true`，否则返回 `false`
 *
 * @remarks
 * 当 `T` 本身为函数类型时此谓词会产生歧义（任何函数都会被识别为更新器），
 * 应避免在这种极端泛型下使用本钩子。
 */
function isStateUpdater<T>(value: T | ((previous: T) => T)): value is (previous: T) => T {
  return typeof value === 'function'
}

/**
 * 受控/非受控状态管理。
 *
 * 当传入 {@link UseControllableStateOptions.value} 时进入受控模式，
 * 状态完全由外部决定；否则进入非受控模式，由本钩子维护内部副本。
 * 两种模式下 {@link UseControllableStateOptions.onChange} 都会被调用。
 *
 * 与直接使用 `useState` 相比，本钩子在 setState 函数式调用中读取最新状态，
 * 同一 tick 内连续多次 `setState(prev => ...)` 不会丢失中间更新。
 *
 * @typeParam T - 状态值的类型
 * @param options - 配置项
 * @returns 二元组：当前状态与更新函数
 *
 * @example
 * ```tsx
 * // 非受控
 * const [open, setOpen] = useControllableState({
 *   defaultValue: false,
 * })
 *
 * // 受控
 * const [tab, setTab] = useControllableState({
 *   value: activeTab,
 *   defaultValue: 'overview',
 *   onChange: setActiveTab,
 * })
 *
 * // 函数式更新
 * setOpen((prev) => !prev)
 * ```
 */
export function useControllableState<T>(options: UseControllableStateOptions<T>): UseControllableStateReturn<T> {
  const { value, defaultValue, onChange } = options
  const isControlled = value !== undefined
  const [internalValue, setInternalValue] = useState<T>(defaultValue)
  const state = isControlled ? value : internalValue

  // 用 ref 镜像最新 state：setState 函数式调用读 ref 拿到最新值，
  // 避免闭包读到过期 state 导致同一 tick 多次更新丢失。
  const stateRef = useLatest(state)
  const onChangeRef = useLatest(onChange)

  const setState = useCallback(
    (nextValue: T | ((previousValue: T) => T)) => {
      const currentValue = stateRef.current
      const resolvedValue = isStateUpdater(nextValue) ? nextValue(currentValue) : nextValue

      if (Object.is(currentValue, resolvedValue)) {
        return
      }
      // 立即同步 ref，使同一 tick 内连续多次函数式 setState 能读到前一次结果。
      stateRef.current = resolvedValue

      if (!isControlled) {
        setInternalValue(resolvedValue)
      }

      onChangeRef.current?.(resolvedValue)
    },
    [isControlled],
  )

  return [state, setState] as const
}
