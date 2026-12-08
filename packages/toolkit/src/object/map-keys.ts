import type { StringKey } from './entries.ts'

/**
 * 变换对象的每个键为新键，返回新对象。
 *
 * 仅遍历字符串键（同 `Object.keys`）：`symbol` 键不会被遍历，也不会出现在返回值里。
 *
 * @remarks
 * 变换后若产生重复键，后者会覆盖前者。
 *
 * @typeParam T - 源对象类型。
 * @param obj - 源对象。
 * @param fn - 变换函数，接收 `(key, value)` 并返回新键。
 * @returns 键被变换后的新对象。
 *
 * @example
 * mapKeys({ a: 1, b: 2 }, (k) => k.toUpperCase()) // { A: 1, B: 2 }
 */
export function mapKeys<T extends object>(
  obj: T,
  fn: (key: StringKey<T>, value: T[StringKey<T>]) => string,
): Record<string, T[StringKey<T>]> {
  const result = {} as Record<string, unknown>
  for (const key of Object.keys(obj)) {
    const typedKey = key as StringKey<T>
    const newKey = fn(typedKey, (obj as Record<PropertyKey, unknown>)[key] as T[StringKey<T>])
    result[newKey] = (obj as Record<PropertyKey, unknown>)[key]
  }
  return result as Record<string, T[StringKey<T>]>
}
