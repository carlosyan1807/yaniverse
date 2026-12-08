import { AbortError } from '../error/abort-error.ts'
import { isNumber } from '../predicate/is-number.ts'

/**
 * 暂停执行指定的时间。支持通过 `AbortSignal` 取消等待。
 *
 * @param ms - 延迟时间，单位为毫秒，默认为 3000。
 * @param signal - 可选的 `AbortSignal`，用于提前取消延迟。取消时会拒绝 Promise 并抛出 `AbortError`。
 * @returns 在指定延迟后解析的 `Promise<void>`。
 * @throws 若 `ms` 不是有效数字则抛出错误；若被中止则抛出 `AbortError`（`DOMException` 子类）。
 *
 * @example 基本用法
 * ```ts
 * await sleep(2000) // 暂停 2 秒
 * await sleep()     // 暂停 3 秒（默认值）
 * ```
 *
 * @example React 中配合 cleanup 使用（推荐）
 * ```tsx
 * import { AbortError, sleep } from '@yaniverse/toolkit'
 * import { useEffect } from 'react'
 *
 * useEffect(() => {
 *   const controller = new AbortController()
 *
 *   async function work() {
 *     try {
 *       await sleep(3000, controller.signal)
 *       if (!controller.signal.aborted) {
 *         console.log('完成')
 *       }
 *     } catch (err) {
 *       // 判断是否为主动取消
 *       if (err instanceof AbortError) {
 *         return // 正常清理，非错误
 *       }
 *       throw err // 其他错误继续抛出
 *     }
 *   }
 *
 *   work()
 *   return () => controller.abort() // 组件卸载时自动取消
 * }, [])
 * ```
 *
 * @example TanStack Start / Next.js SSR 注意事项
 * ```tsx
 * // ✅ 推荐：在路由 loader/action 中使用短时间 sleep
 * export const loader = async () => {
 *   try {
 *     await sleep(100, abortSignal) // 配合框架提供的信号
 *     return json({ data: '...' })
 *   } catch (err) {
 *     if (err.name === 'AbortError') {
 *       // 用户导航离开，正常中断
 *     }
 *     throw err
 *   }
 * }
 *
 * // ⚠️ 避免：在组件渲染阶段长时间 sleep
 * function MyComponent() {
 *   useEffect(() => {
 *     // 即使在 SSR 环境，也要考虑 cleanup
 *     const controller = new AbortController()
 *     sleep(5000, controller.signal).then(() => { ... })
 *     return () => controller.abort()
 *   }, [])
 * }
 * ```
 *
 * @remarks
 * ### 内存泄漏与清理
 * - **React/Vue/Svelte**: 必须在 `useEffect/onUnmounted` 的 cleanup 函数中调用 `controller.abort()`
 * - **Node.js/SSR**: 长时间 sleep 会占用服务器资源，建议配合 `signal` 使用并设置合理超时
 * - **无 signal 参数时**: 无法从外部取消，需确保调用者生命周期覆盖整个延迟周期
 *
 * ### SSR 性能提示
 * - 避免在服务端渲染路径中使用超过 100ms 的 sleep
 * - TanStack Start 的 loader/action 通常提供内置 `abortSignal`，应优先传入
 * - 大量并发请求同时 sleep 可能影响服务器吞吐量
 */
export async function sleep(ms = 3000, signal?: AbortSignal) {
  if (!isNumber(ms)) {
    throw new Error(`[sleep] 延迟时间必须为有效数字，收到: ${String(ms)} (类型: ${typeof ms})`)
  }

  if (signal?.aborted) {
    throw new AbortError(`sleep(${ms}ms) 已被取消`)
  }

  return new Promise<void>((resolve, reject) => {
    const timer = globalThis.setTimeout(() => {
      signal?.removeEventListener('abort', onAbort)
      resolve()
    }, ms)

    const onAbort = () => {
      globalThis.clearTimeout(timer)
      reject(new AbortError(`sleep(${ms}ms) 已被取消`))
    }

    signal?.addEventListener('abort', onAbort, { once: true })
  })
}
