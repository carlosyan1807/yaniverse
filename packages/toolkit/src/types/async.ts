/**
 * 表示一个可等待的值，即值本身或其 `Promise` 包装。
 *
 * 常用于函数重载或泛型约束，表示调用方既可传入同步值也可传入异步 `Promise`。
 *
 * @typeParam T - 基础类型，当未提供 `Promise` 时即为该类型。
 *
 * @example
 * ```ts
 * // 函数接受同步值或 Promise
 * async function process(value: Awaitable<string>) {
 *   return value
 * }
 *
 * process('sync') // 'sync'
 * process(Promise.resolve('async')) // Promise<async>
 * ```
 */
export type Awaitable<T> = T | Promise<T>
