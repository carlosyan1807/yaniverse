import { isNumber } from './is-number.ts'

/**
 * 检查值是否为负数。
 *
 * @param value - 待检查的值。
 * @param allowZero - 是否将零视为负数，默认为 `false`。
 * @returns 若值为负数则返回 `true`，否则返回 `false`。
 *
 * @example
 * isNegativeNumber(-3) // true
 * isNegativeNumber(-0.5) // true
 * isNegativeNumber(0) // false
 * isNegativeNumber(0, true) // true
 * isNegativeNumber(5) // false
 */
export function isNegativeNumber(value: unknown, allowZero = false): value is number {
  return isNumber(value) && (value < 0 || (allowZero && value === 0))
}
