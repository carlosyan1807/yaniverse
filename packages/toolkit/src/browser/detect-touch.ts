import { getNavigator } from './safe-dom/safe-navigator.ts'
import { getWindow } from './safe-dom/safe-window.ts'

/**
 * 探测当前环境是否支持触摸输入。
 *
 * 采用双探测策略：
 * 1. 首选 `navigator.maxTouchPoints > 0`，覆盖现代主流浏览器；
 * 2. 回退到 `'ontouchstart' in window`，兼容 Safari 老版本及部分上报 `maxTouchPoints` 为 0 的设备。
 *
 * 在 SSR 或非浏览器环境中安全返回 `false`。
 *
 * @returns 当前环境支持触摸输入时返回 `true`；否则返回 `false`。
 *
 * @example
 * ```ts
 * if (detectTouch()) {
 *   // 启用触摸交互
 * }
 * ```
 */
export function detectTouch(): boolean {
  const nav = getNavigator()
  if (nav?.maxTouchPoints !== undefined && nav.maxTouchPoints > 0) return true

  const win = getWindow()
  return win !== undefined && 'ontouchstart' in win
}
