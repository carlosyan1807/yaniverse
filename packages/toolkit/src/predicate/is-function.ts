/**
 * 检查值是否为函数。
 *
 * @param value - 待检查的值。
 * @returns 若值为函数则返回 `true`，否则返回 `false`。
 *
 * @example
 * isFunction(() => {}) // true
 * isFunction(function () {}) // true
 * isFunction(class Foo {}) // true
 * isFunction(42) // false
 */
// biome-ignore lint/suspicious/noExplicitAny: 必须使用 any 以保留具体函数签名的类型推断
export function isFunction(value: unknown): value is (...args: any[]) => any {
  return typeof value === 'function'
}
