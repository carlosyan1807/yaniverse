import type { StringKey } from './entries.ts'

/**
 * 返回对象的键数组，类型精确为字符串键的并集（解决原生 `Object.keys` 返回 `string[]` 丢失类型的问题）。
 *
 * 仅枚举字符串键（与原生 `Object.keys` 行为一致，忽略 `symbol` 键）。
 *
 * @typeParam T - 对象类型。
 * @param obj - 源对象。
 * @returns 键数组，类型为 `Array<StringKey<T>>`。
 *
 * @example
 * const obj = { a: 1, b: 2 } as const
 * const ks = keys(obj) // 类型为 ('a' | 'b')[]
 * // ks 中的键可直接用于索引 obj，无需 as 断言
 */
export function keys<T extends object>(obj: T): Array<StringKey<T>> {
  return Object.keys(obj) as Array<StringKey<T>>
}
