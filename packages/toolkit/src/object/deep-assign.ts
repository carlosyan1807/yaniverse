import { isPlainObject } from '../predicate/index.ts'

/**
 * 不可变地深合并源对象到目标对象（仅对普通对象递归）。
 *
 * 递归规则：
 * - 当目标值与源值**均为普通对象**时，递归合并其属性；
 * - 其余情况（含数组、`Date`、类实例等）源值整体替换目标值；
 * - 源值为 `undefined` 时**跳过**，保留目标原值；
 * - 源值为 `null` 时视为有效值，整体覆盖目标值。
 *
 * 返回全新对象，不修改入参。
 *
 * @typeParam T - 目标对象类型。
 * @typeParam U - 源对象类型。
 * @param target - 目标对象。
 * @param source - 源对象。
 * @returns 深合并后的新对象，类型为 `T & U`。
 *
 * @example
 * const result = deepAssign({ a: { x: 1 } }, { a: { y: 2 }, b: null })
 * result // { a: { x: 1, y: 2 }, b: null }
 * // 数组整体替换：deepAssign({ list: [1, 2] }, { list: [3] }) → { list: [3] }
 */
export function deepAssign<T extends object, U extends object>(target: T, source: U): T & U {
  const result = { ...target } as Record<PropertyKey, unknown>

  for (const key of Object.keys(source)) {
    const sourceValue = (source as Record<PropertyKey, unknown>)[key]
    const targetValue = (target as Record<PropertyKey, unknown>)[key]

    if (sourceValue === undefined) {
      continue
    }

    if (isPlainObject(sourceValue) && isPlainObject(targetValue)) {
      result[key] = deepAssign(targetValue as object, sourceValue as object)
    } else {
      result[key] = sourceValue
    }
  }

  return result as T & U
}
