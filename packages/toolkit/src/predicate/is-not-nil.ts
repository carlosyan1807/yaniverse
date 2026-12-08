/**
 * 检查值是否既非 `null` 也非 `undefined`。
 *
 * @param value - 待检查的值。
 * @returns 若值不为 `null` 且不为 `undefined` 则返回 `true`，否则返回 `false`。
 *
 * @example
 * isNotNil('hello') // true
 * isNotNil(0) // true
 * isNotNil(null) // false
 * isNotNil(undefined) // false
 */
export function isNotNil(value: unknown): value is NonNullable<unknown> {
  return value != null
}
