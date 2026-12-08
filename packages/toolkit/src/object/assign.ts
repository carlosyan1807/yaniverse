import { clone } from './clone.ts'

/**
 * 不可变地浅合并源对象到目标对象。
 *
 * 仅合并一层自身可枚举属性，返回全新对象，不修改入参。
 * 用作原生 `Object.assign` 的不可变替代。
 *
 * @remarks
 * 与 {@link assignTo} 的区别：本函数返回新对象且不修改 `target`；
 * 源值为 `undefined` / `null` 时直接写入（与原生 `Object.assign` 行为一致）。
 *
 * @typeParam T - 目标对象类型。
 * @typeParam U - 源对象类型。
 * @param target - 目标对象。
 * @param source - 源对象。
 * @returns 合并后的新对象，类型为 `T & U`。
 *
 * @example
 * const result = assign({ a: 1 }, { b: 2 })
 * result // { a: 1, b: 2 }
 * // target 未被修改
 */
export function assign<T extends object, U extends object>(target: T, source: U): T & U {
  return { ...clone(target), ...source }
}
