import { isFunction } from '../predicate/index.ts'

/**
 * 执行一个值或函数，返回其结果。
 *
 * 当传入的值为函数时，调用该函数并传入参数；否则直接返回该值。
 * 常用于组件 props 或配置项支持函数惰性求值。
 *
 * @typeParam TReturn - 函数返回值类型，或值的类型。
 * @typeParam TArgs - 函数参数类型数组，默认为 `unknown[]`。
 * @param valueOrFn - 值或函数。如果是函数，会被调用并传入后续参数。
 * @param args - 传递给函数的参数（当 `valueOrFn` 为函数时使用）。
 * @returns 若为函数则返回其调用结果，否则返回原值。
 *
 * @example
 * ```ts
 * // 值直接返回
 * runIfFn('hello') // 'hello'
 *
 * // 函数被调用
 * runIfFn((x, y) => x + y, 1, 2) // 3
 *
 * // React 组件惰性求值
 * function MyComponent({ title }: { title: string | (() => string) }) {
 *   const actualTitle = runIfFn(title)
 *   return <h1>{actualTitle}</h1>
 * }
 * ```
 */
export function runIfFn<TReturn, TArgs extends unknown[]>(
  valueOrFn: TReturn | ((...args: TArgs) => TReturn),
  ...args: TArgs
) {
  return isFunction(valueOrFn) ? valueOrFn(...args) : valueOrFn
}
