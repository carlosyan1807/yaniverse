/**
 * 对象的字符串键（`Object.keys` / `Object.values` / `Object.entries` 只遍历这些）。
 *
 * @remarks
 * `keyof T` 会连 `symbol` 键一起带出来，但原生三个枚举 API 从不返回 `symbol`
 * 键——用 `keyof T` 描述它们等于允许调用方写出永假分支。
 */
export type StringKey<T> = Extract<keyof T, string>

/**
 * 一条 entry：键与其值精确配对。
 *
 * @remarks
 * 用元组联合而不是 `[keyof T, T[keyof T]]`，解构后才能保持 key → value 的
 * 关联（TS 的 dependent parameters）：`if (k === 'b')` 之后 `v` 收窄为 `T['b']`。
 * 映射类型上的 `-?` 是必需的——保留可选性会让联合混进 `undefined`，
 * `for..of` 直接报 `TS2488`。
 */
export type Entry<T> = { [K in StringKey<T>]-?: [K, T[K]] }[StringKey<T>]

/**
 * 返回对象的键值对数组，类型精确到逐键配对（解决原生 `Object.entries` 类型丢失的问题）。
 *
 * 仅枚举字符串键（与原生 `Object.entries` 行为一致，忽略 `symbol` 键）。
 *
 * @typeParam T - 对象类型。
 * @param obj - 源对象。
 * @returns 键值对数组，类型为 `Array<Entry<T>>`。
 *
 * @example
 * const obj = { a: 1, b: 'x' } as const
 * for (const [k, v] of entries(obj)) {
 *   // k 类型为 'a' | 'b'；k === 'b' 时 v 精确为 'x'
 * }
 */
export function entries<T extends object>(obj: T): Array<Entry<T>> {
  return Object.entries(obj) as Array<Entry<T>>
}
