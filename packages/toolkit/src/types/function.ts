/**
 * 表示任意函数类型。
 *
 * 默认参数和返回值均为 `any`，语义为"这是一个函数，但签名未知"。
 * 可通过泛型参数指定具体的函数签名。
 *
 * @typeParam TArgs - 参数的类型数组，默认为 `any[]`。
 * @typeParam TReturn - 返回值的类型，默认为 `any`。
 *
 * @example
 * const fn: AnyFunction = (x) => x + 1
 * fn(1) // any
 *
 * const typed: AnyFunction<[number], string> = (x) => String(x)
 * typed(1) // string
 */
// biome-ignore lint/suspicious/noExplicitAny: 任意函数类型需要 any 表达未知签名
export type AnyFunction<TArgs extends any[] = any[], TReturn = any> = (...args: TArgs) => TReturn
