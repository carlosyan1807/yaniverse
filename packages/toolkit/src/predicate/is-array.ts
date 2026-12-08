/**
 * 检查值是否为数组。
 *
 * @param value - 待检查的值。
 * @returns 若值为数组则返回 `true`，否则返回 `false`。
 *
 * @example
 * isArray([]) // true
 * isArray([1, 2, 3]) // true
 * isArray({ length: 3 }) // false
 */
export function isArray(value: unknown): value is unknown[] {
  return Array.isArray(value)
}
