/**
 * 检查值是否为整数。
 *
 * @param value - 待检查的值。
 * @returns 若值为整数则返回 `true`，否则返回 `false`。
 *
 * @example
 * isInteger(42) // true
 * isInteger(0) // true
 * isInteger(3.14) // false
 * isInteger(NaN) // false
 */
export function isInteger(value: unknown): value is number {
  return Number.isInteger(value)
}
