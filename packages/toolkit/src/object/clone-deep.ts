import { isArray, isDate, isMap, isPlainObject, isSet } from '../predicate/index.ts'

/**
 * 深拷贝一个值。
 *
 * 支持以下类型的递归拷贝：
 * - 普通对象（plain object）：递归拷贝自身可枚举属性
 * - 数组：递归拷贝每个元素
 * - `Date`：通过时间戳构造新实例
 * - `Map` / `Set`：递归拷贝键值/元素
 * - 原始值（`string` / `number` / `boolean` / `bigint` / `symbol` / `null` / `undefined`）：直接返回
 *
 * 类实例（非普通对象的内置/自定义实例）按引用浅拷贝，不递归其内部状态，
 * 这与 lodash `cloneDeep` 的行为一致。
 *
 * @param value - 待深拷贝的值。
 * @returns 深拷贝后的全新值。
 *
 * @example
 * const src = { a: 1, nested: { b: [1, 2] }, date: new Date() }
 * const copy = cloneDeep(src)
 * copy !== src
 * copy.nested !== src.nested
 * copy.date !== src.date
 */
export function cloneDeep<T>(value: T): T {
  if (isArray(value)) {
    return value.map((item) => cloneDeep(item)) as T
  }

  if (isPlainObject(value)) {
    const result: Record<PropertyKey, unknown> = {}
    for (const key of Object.keys(value)) {
      result[key] = cloneDeep((value as Record<PropertyKey, unknown>)[key])
    }
    return result as T
  }

  if (isDate(value)) {
    return new Date(value.getTime()) as T
  }

  if (isMap(value)) {
    const result = new Map<unknown, unknown>()
    for (const [key, val] of value) {
      result.set(cloneDeep(key), cloneDeep(val))
    }
    return result as T
  }

  if (isSet(value)) {
    const result = new Set<unknown>()
    for (const val of value) {
      result.add(cloneDeep(val))
    }
    return result as T
  }

  return value
}
