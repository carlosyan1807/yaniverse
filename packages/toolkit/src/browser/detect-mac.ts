import { getNavigator } from './safe-dom/safe-navigator.ts'

/**
 * 探测当前是否为 macOS 环境。
 *
 * 优先匹配 `navigator.userAgentData.platform`（现代 Chromium 客户端提示），
 * 回退到 `navigator.platform`（已废弃但仍普遍可用），最后兜底以 `navigator.userAgent` 检验。
 *
 * 在 SSR 或非浏览器环境中安全返回 `false`。
 *
 * @returns 当前环境为 macOS 时返回 `true`；否则返回 `false`。
 *
 * @example
 * ```ts
 * if (detectMac()) {
 *   // macOS 专属逻辑
 * }
 * ```
 */
export function detectMac(): boolean {
  const nav = getNavigator()
  if (!nav) return false

  const platform = nav.userAgentData?.platform ?? nav.platform ?? ''
  const ua = nav.userAgent ?? ''

  return /Mac/i.test(platform) || /Mac OS X/i.test(ua)
}
