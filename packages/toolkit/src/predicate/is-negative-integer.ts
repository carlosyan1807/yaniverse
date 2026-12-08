import { isInteger } from './is-integer.ts'

/**
 * 检查给定数字是否为负整数。
 *
 * @param value - 待检查的数字。
 * @param allowZero - 是否将零视为负整数，默认为 `false`。
 * @returns 若值为负整数则返回 `true`，否则返回 `false`。
 *
 * @example
 * isNegativeInteger(-3) // true
 * isNegativeInteger(0) // false
 * isNegativeInteger(0, true) // true
 * isNegativeInteger(5) // false
 * isNegativeInteger(-0.5) // false
 */
export function isNegativeInteger(value: unknown, allowZero = false): value is number {
  return isInteger(value) && (value < 0 || (allowZero && value === 0))
}
