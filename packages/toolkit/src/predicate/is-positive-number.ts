import { isNumber } from './is-number.ts'

/**
 * 检查值是否为正数。
 *
 * @param value - 待检查的值。
 * @param allowZero - 是否将零视为正数，默认为 `false`。
 * @returns 若值为正数则返回 `true`，否则返回 `false`。
 *
 * @example
 * isPositiveNumber(5) // true
 * isPositiveNumber(3.14) // true
 * isPositiveNumber(0) // false
 * isPositiveNumber(0, true) // true
 * isPositiveNumber(-3) // false
 */
export function isPositiveNumber(value: unknown, allowZero = false): value is number {
  return isNumber(value) && (value > 0 || (allowZero && value === 0))
}
