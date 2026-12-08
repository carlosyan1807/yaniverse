import type { StringKey } from './entries.ts'

/**
 * 返回对象的值数组，类型精确为字符串键对应值的并集（解决原生 `Object.values` 返回 `any[]` 的问题）。
 *
 * 仅枚举字符串键（与原生 `Object.values` 行为一致，忽略 `symbol` 键）。
 *
 * @typeParam T - 对象类型。
 * @param obj - 源对象。
 * @returns 值数组，类型为 `Array<T[StringKey<T>]>`。
 *
 * @example
 * const obj = { a: 1, b: 2 } as const
 * const vs = values(obj) // 类型为 (1 | 2)[]
 */
export function values<T extends object>(obj: T): Array<T[StringKey<T>]> {
  return Object.values(obj) as Array<T[StringKey<T>]>
}
