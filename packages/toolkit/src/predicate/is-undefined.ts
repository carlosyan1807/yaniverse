/**
 * 检查值是否严格等于 `undefined`。
 *
 * @param value - 待检查的值。
 * @returns 若值为 `undefined` 则返回 `true`，否则返回 `false`。
 *
 * @example
 * isUndefined(undefined) // true
 * isUndefined(null) // false
 */
export function isUndefined(value: unknown): value is undefined {
  return value === undefined
}
