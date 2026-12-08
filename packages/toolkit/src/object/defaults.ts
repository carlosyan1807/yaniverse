/**
 * 突变式浅层填充默认值到目标对象。
 *
 * 仅当目标对象的对应键**不存在**或值为 `undefined`/`null` 时，才用源值填充；
 * 已存在有效值的键保持不变。这与 lodash `defaults` 行为一致（`null` 也被视为缺失）。
 *
 * @remarks
 * 与 {@link merge} 的区别：`merge` 对 `null` 会整体覆盖，本函数对 `null` 跳过。
 *
 * @typeParam T - 目标对象类型。
 * @typeParam U - 源对象类型。
 * @param target - 目标对象（将被修改）。
 * @param source - 提供默认值的源对象。
 * @returns 被修改后的 `target`，类型为 `T & U`。
 *
 * @example
 * const target = { a: 1, b: null }
 * defaults(target, { a: 9, b: 2, c: 3 })
 * target // { a: 1, b: 2, c: 3 }（a 保留，b 被 null 视为缺失而填充，c 新增）
 */
export function defaults<T extends object, U extends object>(target: T, source: U): T & U {
  const targetRecord = target as Record<PropertyKey, unknown>
  const sourceRecord = source as Record<PropertyKey, unknown>

  for (const key of Object.keys(sourceRecord)) {
    const targetValue = targetRecord[key]
    const sourceValue = sourceRecord[key]
    if (targetValue === undefined || targetValue === null) {
      targetRecord[key] = sourceValue
    }
  }

  return target as T & U
}
