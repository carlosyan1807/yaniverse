import { cloneDeep } from './clone-deep.ts'
import { merge } from './merge.ts'

/**
 * 不可变地全深度合并源对象到目标对象（含数组索引递归）。
 *
 * 递归规则与 lodash `merge` 一致：普通对象递归合并，数组按索引逐元素递归，
 * `undefined` 跳过，`null` 覆盖。返回全新对象，不修改入参。
 *
 * @remarks
 * 与 {@link deepAssign} 的区别：本函数对**数组也递归合并**（按索引逐元素），
 * 而 {@link deepAssign} 的数组整体替换。若需要突变式全深合并，见 {@link merge}。
 *
 * @typeParam T - 目标对象类型。
 * @typeParam U - 源对象类型。
 * @param target - 目标对象。
 * @param source - 源对象。
 * @returns 深合并后的新对象，类型为 `T & U`。
 *
 * @example
 * const result = deepMerge({ list: [1, 2] }, { list: [9] })
 * result // { list: [9, 2] }
 * // target 未被修改
 */
export function deepMerge<T extends object, U extends object>(target: T, source: U): T & U {
  return merge(cloneDeep(target), source)
}
