import { isPlainObject } from '../predicate/index.ts'
import { cloneDeep } from './clone-deep.ts'

/**
 * 突变式全深度填充默认值到目标对象。
 *
 * 递归规则：
 * - 双方均为普通对象时，递归向下填充；
 * - 仅当目标键不存在或值为 `undefined`/`null` 时才用源值填充（与 lodash `defaultsDeep` 一致）；
 * - 数组整体按索引判断缺失后填充，不合并元素。
 *
 * @remarks
 * 与 {@link merge} / {@link deepMerge} 的区别：默认值填充对 `null` 跳过，
 * 而 merge 系列对 `null` 整体覆盖。
 *
 * @typeParam T - 目标对象类型。
 * @typeParam U - 源对象类型。
 * @param target - 目标对象（将被修改）。
 * @param source - 提供默认值的源对象。
 * @returns 被修改后的 `target`，类型为 `T & U`。
 *
 * @example
 * const target = { a: { x: 1, y: null } }
 * defaultsDeep(target, { a: { y: 2, z: 3 } })
 * target // { a: { x: 1, y: 2, z: 3 } }
 */
export function defaultsDeep<T extends object, U extends object>(target: T, source: U): T & U {
  const targetRecord = target as Record<PropertyKey, unknown>
  const sourceRecord = source as Record<PropertyKey, unknown>

  for (const key of Object.keys(sourceRecord)) {
    const targetValue = targetRecord[key]
    const sourceValue = sourceRecord[key]

    if (isPlainObject(targetValue) && isPlainObject(sourceValue)) {
      defaultsDeep(targetValue as object, sourceValue as object)
      continue
    }

    if (targetValue === undefined || targetValue === null) {
      targetRecord[key] = cloneDeep(sourceValue)
    }
  }

  return target as T & U
}
