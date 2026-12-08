import { isTypeOfTag } from './is-type-of-tag.ts'

/**
 * 检查值是否为 `RegExp` 实例。
 *
 * @param value - 待检查的值。
 * @returns 若值为正则表达式则返回 `true`，否则返回 `false`。
 *
 * @example
 * isRegExp(/test/) // true
 * isRegExp(new RegExp('test')) // true
 * isRegExp('test') // false
 */
export function isRegExp(value: unknown): value is RegExp {
  return isTypeOfTag(value, 'RegExp')
}
