/**
 * 不可变地剔除对象中指定的键，返回剩余属性的新对象。
 *
 * 拷贝自身**可枚举**属性（字符串键 + `symbol` 键），与返回类型 `Omit<T, K>` 一致；
 * 不可枚举属性（如数组 `length`）不拷。
 *
 * @typeParam T - 源对象类型。
 * @typeParam K - 被剔除的键（必须是 `T` 的键）。
 * @param obj - 源对象。
 * @param keys - 要剔除的键数组。
 * @returns 剔除指定键后的新对象，类型为 `Omit<T, K>`。
 *
 * @example
 * omit({ a: 1, b: 2, c: 3 }, ['b']) // { a: 1, c: 3 }
 */
export function omit<T extends object, K extends keyof T>(obj: T, keys: readonly K[]): Omit<T, K> {
  const exclude = new Set<PropertyKey>(keys)
  const result = {} as Record<PropertyKey, unknown>
  for (const key of Reflect.ownKeys(obj)) {
    if (exclude.has(key)) continue
    if (Object.getOwnPropertyDescriptor(obj, key)?.enumerable === true) {
      result[key] = (obj as Record<PropertyKey, unknown>)[key]
    }
  }
  return result as Omit<T, K>
}
