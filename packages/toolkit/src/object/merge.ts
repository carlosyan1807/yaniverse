import { isArray, isPlainObject } from '../predicate/index.ts'

/**
 * 全深度递归合并的核心实现。
 *
 * 递归规则（与 lodash `merge` 一致）：
 * - 当目标值与源值**均为普通对象**时，递归合并其属性；
 * - 当目标值与源值**均为数组**时，按索引逐元素递归合并；
 * - 其余情况源值整体替换目标值；
 * - 源值为 `undefined` 时**跳过**，保留目标原值；
 * - 源值为 `null` 时视为有效值，整体覆盖目标值。
 *
 * @param target - 目标对象（突变式合并到此对象）。
 * @param source - 源对象。
 * @returns 合并后的 `target`。
 */
function mergeCore(
  target: Record<PropertyKey, unknown>,
  source: Record<PropertyKey, unknown>,
): Record<PropertyKey, unknown> {
  for (const key of Object.keys(source)) {
    const sourceValue = source[key]

    if (sourceValue === undefined) {
      continue
    }

    const targetValue = target[key]

    if (isPlainObject(sourceValue) && isPlainObject(targetValue)) {
      mergeCore(targetValue, sourceValue)
      continue
    }

    if (isArray(sourceValue) && isArray(targetValue)) {
      const result: unknown[] = targetValue.slice()
      for (let i = 0; i < sourceValue.length; i += 1) {
        const sv = sourceValue[i]
        if (sv === undefined) continue
        const tv = result[i]
        if (isPlainObject(sv) && isPlainObject(tv)) {
          const nested: Record<PropertyKey, unknown> = {}
          mergeCore(nested, tv as Record<PropertyKey, unknown>)
          mergeCore(nested, sv as Record<PropertyKey, unknown>)
          result[i] = nested
        } else if (isArray(sv) && isArray(tv)) {
          const nestedArr: unknown[] = tv.slice()
          for (let j = 0; j < sv.length; j += 1) {
            if (sv[j] === undefined) continue
            nestedArr[j] = sv[j]
          }
          result[i] = nestedArr
        } else {
          result[i] = sv
        }
      }
      target[key] = result
      continue
    }

    target[key] = sourceValue
  }

  return target
}

/**
 * 突变式全深度合并源对象到目标对象。
 *
 * 递归规则与 lodash `merge` 一致：普通对象递归合并，数组按索引逐元素递归，
 * `undefined` 跳过，`null` 覆盖。直接修改 `target` 并返回它。
 *
 * @remarks
 * 若希望以不可变方式使用，传入 `{}` 作为首参：`merge({}, a, b)`。
 * 不可变版本见 {@link deepMerge}（普通对象与数组均按索引递归合并）。
 *
 * @typeParam T - 目标对象类型。
 * @typeParam U - 源对象类型。
 * @param target - 目标对象（将被修改）。
 * @param source - 源对象。
 * @returns 被修改后的 `target`，类型为 `T & U`。
 *
 * @example
 * const target = { a: { x: 1 }, list: [1, 2] }
 * merge(target, { a: { y: 2 }, list: [9] })
 * target // { a: { x: 1, y: 2 }, list: [9, 2] }
 */
export function merge<T extends object, U extends object>(target: T, source: U): T & U {
  return mergeCore(target as Record<PropertyKey, unknown>, source as Record<PropertyKey, unknown>) as T & U
}
