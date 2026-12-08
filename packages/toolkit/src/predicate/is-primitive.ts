import type { Primitive } from '../types/basic.ts'
import { isNil } from './is-nil.ts'

/**
 * 检查值是否为原始类型。
 *
 * 原始类型包括 `null`、`undefined`、`boolean`、`number`、`bigint`、`string`、`symbol`。
 *
 * @param value - 待检查的值。
 * @returns 若值为原始类型则返回 `true`，否则返回 `false`。
 *
 * @example
 * isPrimitive(42) // true
 * isPrimitive('hello') // true
 * isPrimitive(null) // true
 * isPrimitive({}) // false
 * isPrimitive([]) // false
 */
export function isPrimitive(value: unknown): value is Primitive {
  return isNil(value) || (typeof value !== 'object' && typeof value !== 'function')
}
