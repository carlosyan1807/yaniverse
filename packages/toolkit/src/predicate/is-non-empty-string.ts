import { isString } from './is-string.ts'

/**
 * 检查值是否为非空字符串。
 *
 * @param value - 待检查的值。
 * @param trim - 是否在检查前去除首尾空白字符，默认为 `true`。
 * @returns 若值为非空字符串则返回 `true`，否则返回 `false`。
 *
 * @example
 * isNonEmptyString('hello') // true
 * isNonEmptyString('   ') // false
 * isNonEmptyString('   ', false) // true
 * isNonEmptyString('') // false
 * isNonEmptyString(123) // false
 */
export function isNonEmptyString(value: unknown, trim = true): value is string {
  if (!isString(value)) return false
  return (trim ? value.trim() : value).length > 0
}
