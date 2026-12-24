import type { Ref, RefCallback } from 'react'

import { isFunction } from '@yaniverse/toolkit/predicate'

/** 可合并的 ref 类型：React ref 或空值 */
export type PossibleRef<T> = Ref<T> | null | undefined

/**
 * 将多个 ref 合并为一个回调 ref，按传入顺序依次赋值。
 *
 * 用于需要同时挂载多个 ref 的场景（如外部传入 ref 与内部业务 ref）。
 * 函数式 ref 的返回值若为清理函数，会在卸载时按逆序执行；对象 ref 仅更新 `current`。
 *
 * @template T - ref 指向的元素类型
 * @param refs - 待合并的 ref 列表，空值会被跳过
 * @returns 合并后的回调 ref；有清理函数时返回清理函数（React 在卸载/ref 变更时执行），否则返回 undefined
 * @example
 * ```ts
 * const ref = useRef<HTMLDivElement>(null)
 * const setRefs = composeRefs(ref, (node) => node?.focus())
 * // <div ref={setRefs} />
 * ```
 */
export function composeRefs<T>(...refs: PossibleRef<T>[]): RefCallback<T> {
  return (value) => {
    const cleanups: Array<() => void> = []

    for (const ref of refs) {
      if (!ref) continue

      if (isFunction(ref)) {
        const cleanup = ref(value)
        if (isFunction(cleanup)) {
          cleanups.push(cleanup)
        }
      } else {
        ref.current = value
      }
    }

    if (cleanups.length > 0) {
      return () => {
        for (const cleanup of [...cleanups].reverse()) {
          cleanup()
        }
      }
    }
  }
}
