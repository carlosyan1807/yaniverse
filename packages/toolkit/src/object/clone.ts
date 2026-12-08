import { isArray, isPlainObject } from '../predicate/index.ts'

/**
 * 浅拷贝一个值。
 *
 * 对于普通对象和数组，返回一个新的一层副本（内部元素仍为引用）；
 * 对于其他值（原始值、类实例、`Date` 等）直接返回原值引用。
 *
 * 该函数在内部被 {@link assign} 用作不可变浅拷贝的基础实现。
 *
 * @param value - 待浅拷贝的值。
 * @returns 浅拷贝后的值。
 *
 * @example
 * const src = { a: 1, nested: { b: 2 } }
 * const copy = clone(src)
 * copy.nested === src.nested // true（浅层，嵌套仍是引用）
 */
export function clone<T>(value: T): T {
  if (isArray(value)) {
    return value.slice() as T
  }
  if (isPlainObject(value)) {
    return { ...(value as Record<PropertyKey, unknown>) } as T
  }
  return value
}
