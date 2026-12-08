import { isTypeOfTag } from './is-type-of-tag.ts'

/**
 * 检查值是否为 `Set`（跨 realm 安全）。
 *
 * @param value - 待检查的值。
 * @returns 若值为 `Set` 则返回 `true`，否则返回 `false`。
 *
 * @example
 * isSet(new Set()) // true
 * isSet(new WeakSet()) // false
 * isSet([]) // false
 */
export function isSet(value: unknown): value is Set<unknown> {
  return isTypeOfTag(value, 'Set')
}
