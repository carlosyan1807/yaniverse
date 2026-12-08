import { isNull } from './is-null.ts'

/**
 * 检查值是否为普通对象（plain object）。
 *
 * 由 `{}`、`new Object()`、`Object.create(null)` 创建的对象均返回 `true`；
 * 其他内置类型实例（如 `Date`、`Array`、`RegExp` 等）及类实例均返回 `false`。
 *
 * @remarks
 * 实现参考 [sindresorhus/is-plain-obj](https://github.com/sindresorhus/is-plain-obj)，
 * 可正确处理跨 realm（如 `iframe`）创建的对象。
 *
 * @param value - 待检查的值。
 * @returns 若值为普通对象则返回 `true`，否则返回 `false`。
 *
 * @example
 * isPlainObject({ foo: 'bar' }) // true
 * isPlainObject(Object.create(null)) // true
 * isPlainObject([1, 2, 3]) // false
 * isPlainObject(new Date()) // false
 * isPlainObject(null) // false
 */
export function isPlainObject(value: unknown): value is Record<PropertyKey, unknown> {
  if (typeof value !== 'object' || isNull(value)) {
    return false
  }

  const prototype: unknown = Object.getPrototypeOf(value)

  return (
    (isNull(prototype) || prototype === Object.prototype || isNull(Object.getPrototypeOf(prototype))) &&
    !(Symbol.toStringTag in value) &&
    !(Symbol.iterator in value)
  )
}
