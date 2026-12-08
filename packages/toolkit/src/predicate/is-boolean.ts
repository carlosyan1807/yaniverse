/**
 * 检查值是否为 `boolean` 类型。
 *
 * @param value - 待检查的值。
 * @returns 若值为 `true` 或 `false` 则返回 `true`，否则返回 `false`。
 *
 * @example
 * isBoolean(true) // true
 * isBoolean(false) // true
 * isBoolean(0) // false
 * isBoolean('true') // false
 */
export function isBoolean(value: unknown): value is boolean {
  return typeof value === 'boolean'
}
