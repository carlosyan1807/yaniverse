import { isPromiseLike } from '../predicate/index.ts'
import type { Awaitable } from '../types/index.ts'

/**
 * attempt 函数的联合返回类型。
 *
 * 成功时为 `[undefined, value]`，失败时为 `[error, undefined]`。
 */
export type AttemptResult<T, E = unknown> = readonly [undefined, T] | readonly [E, undefined]

/**
 * 安全执行一个函数并返回其结果或错误。
 *
 * 与直接调用不同，此函数将捕获函数执行过程中抛出的任意错误，
 * 并以元组形式返回结果，避免使用 `try/catch` 包装。
 *
 * 模式为 Result-like 返回：`[error, undefined]` 表示失败，`[undefined, value]` 表示成功。
 *
 * @typeParam T - 函数返回值类型。
 * @typeParam E - 错误类型，默认为 `unknown`。
 * @param fn - 要执行的函数，返回值可为同步或异步。
 * @returns 成功时返回 `[undefined, value]`，失败时返回 `[error, undefined]`；
 *   若函数返回 `Promise`，则返回 `Promise<AttemptResult<T, E>>`。
 *
 * @example
 * ```ts
 * // 同步函数
 * const [error, result] = attempt(() => JSON.parse('{"ok": true}'))
 * // => [undefined, { ok: true }]
 *
 * const [error, result] = attempt(() => JSON.parse('invalid'))
 * // => [SyntaxError, undefined]
 * ```
 *
 * @example
 * ```ts
 * // 异步函数
 * const [error, result] = await attempt(async () => {
 *   const res = await fetch('/api/data')
 *   return res.json()
 * })
 * ```
 */
export function attempt<T, E = unknown>(fn: () => Promise<T>): Promise<AttemptResult<T, E>>
export function attempt<T, E = unknown>(fn: () => T): AttemptResult<T, E>
export function attempt<T, E = unknown>(fn: () => Awaitable<T>): Awaitable<AttemptResult<T, E>> {
  try {
    const result = fn()

    if (isPromiseLike<T>(result)) {
      return result.then(
        (resolved) => [undefined, resolved] as const,
        (rejected) => [rejected, undefined] as const,
      )
    } else {
      return [undefined, result] as const
    }
  } catch (error) {
    return [error as E, undefined] as const
  }
}
