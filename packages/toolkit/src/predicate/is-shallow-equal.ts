/**
 * 浅比较两个对象的全部自有可枚举属性是否相等。
 *
 * 仅遍历第一层：原始值字段用 {@link Object.is} 比较，嵌套对象/数组按引用比对。
 * 适合所有字段为原始值的扁平状态对象（如 viewport 快照）的高频比较。
 *
 * 与 {@link isEqual} 的差异：后者递归深比较，适合任意结构但成本高；
 * 本函数不递归，O(n) 其中 n 为自有键数量，用于 60Hz 高频路径。
 *
 * @typeParam T - 对象类型，应仅含原始值字段以保证语义正确
 * @param a - 第一个对象
 * @param b - 第二个对象
 * @returns 若两对象自有键数量相同且逐键 {@link Object.is} 相等则返回 `true`，否则 `false`
 *
 * @example
 * ```ts
 * isShallowEqual({ a: 1, b: 'x' }, { a: 1, b: 'x' }) // true
 * isShallowEqual({ a: 1 }, { a: 1, b: 2 }) // false（键数不同）
 * isShallowEqual({ a: NaN }, { a: NaN }) // true（Object.is 处理 NaN）
 * isShallowEqual({ a: [1] }, { a: [1] }) // false（嵌套按引用）
 * ```
 */
export function isShallowEqual<T extends object>(a: T, b: T): boolean {
  const aKeys = Object.keys(a)
  const bKeys = Object.keys(b)

  if (aKeys.length !== bKeys.length) return false

  for (let i = 0; i < aKeys.length; i++) {
    const key = aKeys[i] as keyof T
    if (!Object.is(a[key], b[key])) return false
  }

  return true
}
