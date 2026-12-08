import { getWindow } from './safe-dom/safe-window.ts'

/**
 * 一次性读取指定媒体查询当前是否匹配（无订阅、无重渲染）。
 *
 * 分工（与订阅式二选一，不混用）：
 * - 事件时 / 一次性判断（如动效点火前查 `prefers-reduced-motion`）→ 用它；
 * - 需响应变化的渲染分支 → `createMediaQueryHelper().watch`
 *  （react 侧 `useMediaQuery`）。注意 helper 的 `getMatches` 只对 watch 过的
 *   query 有效，一次性读不要用它（未注册恒返 `false`）。
 *
 * 在 SSR 或非浏览器环境中安全返回 `false`。
 *
 * @param query CSS Media Query 查询字符串
 * @returns 当前匹配时返回 `true`；否则返回 `false`。
 *
 * @example
 * ```ts
 * if (isMediaMatched('(prefers-reduced-motion: reduce)')) return
 * ```
 */
export function isMediaMatched(query: string): boolean {
  return getWindow()?.matchMedia?.(query).matches ?? false
}
