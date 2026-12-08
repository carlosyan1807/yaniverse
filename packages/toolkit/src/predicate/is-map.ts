import { isTypeOfTag } from './is-type-of-tag.ts'

/**
 * 检查值是否为 `Map`（跨 realm 安全）。
 *
 * @param value - 待检查的值。
 * @returns 若值为 `Map` 则返回 `true`，否则返回 `false`。
 *
 * @example
 * isMap(new Map()) // true
 * isMap(new WeakMap()) // false
 * isMap({}) // false
 */
export function isMap(value: unknown): value is Map<unknown, unknown> {
  return isTypeOfTag(value, 'Map')
}
