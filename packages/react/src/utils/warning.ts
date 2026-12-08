/**
 * 在开发环境输出符合规范的 warning；生产环境由 vite / rollup 的 `define`
 * 替换 `process.env.NODE_ENV` 为 `"production"` 字面量，minifier 识别为死代码并整段移除。
 *
 * 仅供 `packages/react` 内部 dev-only 诊断使用；调用方都在 react 包内，
 * 不外提到 `@yaniverse/toolkit`，避免给纯函数工具包背上 `@types/node` 依赖。
 *
 * @param scope - 警告来源标识（如 hook / module 名）
 * @param message - 警告正文
 *
 * @example
 * ```ts
 * warning('useLocalStorage', `写入 storage 失败 (${k}): ${e.message}`)
 * // [useLocalStorage] 写入 storage 失败 (tok): QuotaExceededError
 * ```
 */
export function warning(scope: string, message: string): void {
  if (process.env.NODE_ENV !== 'production') {
    // biome-ignore lint/suspicious/noConsole: <dev-only, prod 整段被 vite/rollup define 静态消除>
    console.warn(`[${scope}] ${message}`)
  }
}
