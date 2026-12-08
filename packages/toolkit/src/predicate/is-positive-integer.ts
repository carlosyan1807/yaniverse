import { isInteger } from './is-integer.ts'

/**
 * 检查给定数字是否为正整数。
 *
 * @param value - 待检查的数字。
 * @param allowZero - 是否将零视为正整数，默认为 `false`。
 * @returns 若值为正整数则返回 `true`，否则返回 `false`。
 *
 * @example
 * isPositiveInteger(5) // true
 * isPositiveInteger(0) // false
 * isPositiveInteger(0, true) // true
 * isPositiveInteger(-3) // false
 * isPositiveInteger(3.5) // false
 */
export function isPositiveInteger(value: unknown, allowZero = false): value is number {
  return isInteger(value) && (value > 0 || (allowZero && value === 0))
}
