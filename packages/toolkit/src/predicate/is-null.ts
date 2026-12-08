/**
 * 检查值是否严格等于 `null`。
 *
 * @param value - 待检查的值。
 * @returns 若值为 `null` 则返回 `true`，否则返回 `false`。
 *
 * @example
 * isNull(null) // true
 * isNull(undefined) // false
 */
export function isNull(value: unknown): value is null {
  return value === null
}
