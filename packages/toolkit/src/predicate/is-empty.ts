import { isArray } from './is-array.ts'
import { isBigint } from './is-bigint.ts'
import { isBoolean } from './is-boolean.ts'
import { isDate } from './is-date.ts'
import { isFunction } from './is-function.ts'
import { isNil } from './is-nil.ts'
import { isNumber } from './is-number.ts'
import { isPlainObject } from './is-plain-object.ts'
import { isString } from './is-string.ts'
import { isSymbol } from './is-symbol.ts'

/**
 * 检查值是否为"空"。
 *
 * 以下值被视为空：
 * - `null`、`undefined`
 * - `true`、`false`
 * - `0`、`0n`
 * - `''`（空字符串）
 * - `[]`（空数组）
 * - `{}`（无可枚举键的普通对象）
 * - 无效 `Date`（`getTime()` 返回 `NaN`）
 * - 具有 `length` 属性且值为 `0` 的类数组对象
 * - 具有 `size` 属性且值为 `0` 的类集合对象
 *
 * 函数和 `Symbol` 永远不被视为空。
 *
 * @param value - 待检查的值。
 * @returns 若值为空则返回 `true`，否则返回 `false`。
 *
 * @example
 * isEmpty(null) // true
 * isEmpty('') // true
 * isEmpty(0) // true
 * isEmpty([]) // true
 * isEmpty({}) // true
 * isEmpty('hello') // false
 * isEmpty([1, 2]) // false
 */
export function isEmpty(value: unknown) {
  if (isNil(value)) return true
  if (isBoolean(value)) return true
  if (isNumber(value)) return value === 0
  if (isString(value)) return value.length === 0
  if (isArray(value)) return value.length === 0
  if (isPlainObject(value)) return Object.keys(value).length === 0
  if (isFunction(value)) return false
  if (isSymbol(value)) return false
  if (isBigint(value)) return value === 0n
  if (isDate(value)) return Number.isNaN(value.getTime())

  const length = (value as { length: unknown }).length
  if (isNumber(length)) return length === 0
  const size = (value as { size: unknown }).size
  if (isNumber(size)) return size === 0

  return false
}
