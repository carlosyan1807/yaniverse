import { isFunction } from './is-function.ts'
import { isNotNil } from './is-not-nil.ts'

/**
 * 检查值是否为非 `null`/`undefined` 的 `object` 类型。
 *
 * 在 JavaScript 中，函数（function）也属于 `object` 类型，因此也会返回 `true`。
 * 该规则与 Lodash 的 `isObject` 一致。
 *
 * @param value - 待检查的值
 * @returns 若值为非 `null`/`undefined` 的 `object`（或 `function`）则返回 `true`，否则返回 `false`
 *
 * @example
 * isObject({}) // true
 * isObject(new Object()) // true
 * isObject([]) // true
 * isObject(new Date()) // true
 * isObject(() => {}) // true
 * isObject(null) // false
 * isObject(undefined) // false
 * isObject('str') // false
 * isObject(42) // false
 */
export function isObject(value: unknown): value is object {
  return isNotNil(value) && (typeof value === 'object' || isFunction(value))
}
