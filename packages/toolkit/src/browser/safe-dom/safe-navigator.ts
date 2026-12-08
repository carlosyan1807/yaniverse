/**
 * 浏览器 navigator 的最小安全子集类型。
 *
 * 仅声明 toolkit 中各探测函数（detectMac / detectWindows / detectTouch）会读取的字段。
 * 新增探测函数若需读取 navigator 上其他字段，应在此类型显式补声明，
 * 让"安全读 navigator"这一抽象所支撑的探测范围一目了然。
 *
 * @see {@link getNavigator} 安全读取全局 navigator 的入口
 */
export type SafeNavigator = {
  /** `navigator.platform`，部分老浏览器或 SSR 环境可能未声明 */
  platform?: string
  /** `navigator.userAgent`，UA 字符串 */
  userAgent?: string
  /** `navigator.userAgentData`，Chromium 系客户端提示，较 `userAgent` 更结构化 */
  userAgentData?: {
    /** `userAgentData.platform`，如 `'macOS'` / `'Windows'` / `'Android'` */
    platform?: string
  }
  /**
   * `navigator.maxTouchPoints`，指明设备能同时上报的最大触摸接触点数。
   * 触摸设备通常 > 0；桌面设备通常为 0 或未定义。
   */
  maxTouchPoints?: number
}

/**
 * 安全地获取浏览器 navigator 对象。
 *
 * 在 SSR 或其他非浏览器环境（无 `globalThis.navigator`）中返回 `undefined`，
 * 避免探测函数需要各自重复书写 `typeof navigator === 'undefined'` 守卫。
 *
 * 返回值收窄为 {@link SafeNavigator} 子集类型，让消费方仅能看到显式声明的字段。
 *
 * @returns 浏览器环境返回 navigator 的安全子集；非浏览器环境返回 `undefined`。
 *
 * @example
 * ```ts
 * const nav = getNavigator()
 * if (nav?.userAgent) {
 *   console.log(nav.userAgent)
 * }
 * ```
 */
export function getNavigator(): SafeNavigator | undefined {
  if (typeof globalThis.navigator === 'undefined') return undefined
  // 必须使用 `as unknown as` 强转：globalThis.navigator 的标准类型（Navigator）
  // 未暴露 userAgentData / maxTouchPoints 在所有 lib.d.ts 中一致的子集，
  // 强转至 SafeNavigator 子集以隔离类型表述差异，并约束探测函数只能访问声明字段。
  return globalThis.navigator as unknown as SafeNavigator
}
