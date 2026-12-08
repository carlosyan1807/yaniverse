import { isNumber } from './is-number.ts'

/**
 * 检查值是否为浮点数（非整数的有限数字）。
 *
 * @param value - 待检查的值。
 * @returns 若值为浮点数则返回 `true`，否则返回 `false`。
 *
 * @example
 * isFloat(3.14) // true
 * isFloat(-0.5) // true
 * isFloat(42) // false
 * isFloat(NaN) // false
 */
export function isFloat(value: unknown): value is number {
  return isNumber(value) && value % 1 !== 0
}
