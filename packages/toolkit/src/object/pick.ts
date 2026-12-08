/**
 * 不可变地挑选对象中指定的键，返回仅含这些属性的新对象。
 *
 * @typeParam T - 源对象类型。
 * @typeParam K - 被挑选的键（必须是 `T` 的键）。
 * @param obj - 源对象。
 * @param keys - 要挑选的键数组。
 * @returns 仅含指定键的新对象，类型为 `Pick<T, K>`。
 *
 * @example
 * pick({ a: 1, b: 2, c: 3 }, ['a', 'c']) // { a: 1, c: 3 }
 */
export function pick<T extends object, K extends keyof T>(obj: T, keys: readonly K[]): Pick<T, K> {
  const result = {} as Record<PropertyKey, unknown>
  for (const key of keys) {
    if (key in obj) {
      result[key as PropertyKey] = (obj as Record<PropertyKey, unknown>)[key as PropertyKey]
    }
  }
  return result as Pick<T, K>
}
