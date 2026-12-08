/**
 * 突变式浅合并源对象到目标对象。
 *
 * 仅合并一层自身可枚举属性，直接修改 `target` 并返回它。
 * 用作显式表达"修改目标"意图的 `Object.assign(target, source)` 替代。
 *
 * @remarks
 * 与 {@link assign} 的区别：本函数修改 `target` 本身；
 * 源值为 `undefined` / `null` 时直接写入（与原生 `Object.assign` 行为一致）。
 *
 * @typeParam T - 目标对象类型。
 * @typeParam U - 源对象类型。
 * @param target - 目标对象（将被修改）。
 * @param source - 源对象。
 * @returns 被修改后的 `target`，类型为 `T & U`。
 *
 * @example
 * const target = { a: 1 }
 * const result = assignTo(target, { b: 2 })
 * result === target // true（同一引用）
 */
export function assignTo<T extends object, U extends object>(target: T, source: U): T & U {
  return Object.assign(target, source)
}
