/**
 * 检查值是否为 `null` 或 `undefined`。
 *
 * @param value - 待检查的值。
 * @returns 若值为 `null` 或 `undefined` 则返回 `true`，否则返回 `false`。
 *
 * @example
 * isNil(null) // true
 * isNil(undefined) // true
 * isNil(0) // false
 * isNil('') // false
 */
export function isNil(value: unknown): value is null | undefined {
  return value == null
}
