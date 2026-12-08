import type { StringKey } from './entries.ts'

/**
 * 变换对象的每个值为新值，返回新对象。
 *
 * 仅遍历字符串键（同 `Object.keys`）：`symbol` 键既不会被遍历，也不会出现在返回值里，
 * 因此返回类型只声明字符串键。
 *
 * @typeParam T - 源对象类型。
 * @typeParam R - 变换后的值类型。
 * @param obj - 源对象。
 * @param fn - 变换函数，接收 `(value, key)` 并返回新值。
 * @returns 值被变换后的新对象，类型为 `Record<StringKey<T>, R>`。
 *
 * @example
 * mapValues({ a: 1, b: 2 }, (v) => v * 10) // { a: 10, b: 20 }
 */
export function mapValues<T extends object, R>(
  obj: T,
  fn: (value: T[StringKey<T>], key: StringKey<T>) => R,
): Record<StringKey<T>, R> {
  const result = {} as Record<PropertyKey, unknown>
  for (const key of Object.keys(obj)) {
    const typedKey = key as StringKey<T>
    result[key] = fn((obj as Record<PropertyKey, unknown>)[key] as T[StringKey<T>], typedKey)
  }
  return result as Record<StringKey<T>, R>
}
