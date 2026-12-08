/**
 * 检查值是否为 `bigint` 类型。
 *
 * @param value - 待检查的值。
 * @returns 若值为 `bigint` 则返回 `true`，否则返回 `false`。
 *
 * @example
 * isBigint(10n) // true
 * isBigint(BigInt(10)) // true
 * isBigint(10) // false
 */
export function isBigint(value: unknown): value is bigint {
  return typeof value === 'bigint'
}
