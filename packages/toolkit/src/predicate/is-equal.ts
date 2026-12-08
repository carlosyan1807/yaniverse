import { isArray } from './is-array.ts'
import { isDate } from './is-date.ts'
import { isMap } from './is-map.ts'
import { isPlainObject } from './is-plain-object.ts'
import { isSet } from './is-set.ts'

/**
 * 深比较两个值是否相等。
 *
 * 支持原始值、数组、普通对象、`Date`、`Map`、`Set` 的递归比较；
 * 函数与 `Symbol` 按引用比较；类实例按引用比较。
 *
 * @param a - 第一个值。
 * @param b - 第二个值。
 * @returns 若两值深度相等则返回 `true`，否则返回 `false`。
 *
 * @example
 * isEqual({ a: [1, 2] }, { a: [1, 2] }) // true
 * isEqual(new Date(0), new Date(0)) // true
 * isEqual(new Map([['k', 1]]), new Map([['k', 1]])) // true
 * isEqual({ a: 1 }, { a: 2 }) // false
 */
export function isEqual(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) {
    return true
  }

  // 廉价大类拦截：走到此处两值必然不是同一原始值；
  // 若基础类型标签不同则必不相等（null/undefined 已被上方 Object.is 处理，不会误杀）
  if (typeof a !== typeof b) {
    return false
  }

  if (isArray(a) && isArray(b)) {
    if (a.length !== b.length) return false
    return a.every((item, index) => isEqual(item, b[index]))
  }

  if (isPlainObject(a) && isPlainObject(b)) {
    const aKeys = Object.keys(a)
    const bKeys = Object.keys(b)
    if (aKeys.length !== bKeys.length) return false
    return aKeys.every((key) => isEqual(a[key], b[key]))
  }

  if (isDate(a) && isDate(b)) {
    return a.getTime() === b.getTime()
  }

  if (isMap(a) && isMap(b)) {
    if (a.size !== b.size) return false
    for (const [key, value] of a) {
      if (!b.has(key) || !isEqual(value, b.get(key))) return false
    }
    return true
  }

  if (isSet(a) && isSet(b)) {
    if (a.size !== b.size) return false
    for (const value of a) {
      if (!b.has(value)) return false
    }
    return true
  }

  return false
}
