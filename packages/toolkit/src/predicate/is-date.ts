import { isTypeOfTag } from './is-type-of-tag.ts'

/**
 * 检查值是否为 `Date` 实例。
 *
 * @param value - 待检查的值。
 * @returns 若值为 `Date` 实例则返回 `true`，否则返回 `false`。
 *
 * @example
 * isDate(new Date()) // true
 * isDate('2024-01-01') // false
 * isDate(1704067200000) // false
 */
export function isDate(value: unknown): value is Date {
  return isTypeOfTag(value, 'Date')
}
