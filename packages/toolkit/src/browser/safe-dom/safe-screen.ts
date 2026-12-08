/**
 * 浏览器 screen.orientation 的最小安全子集类型。
 *
 * 仅声明 viewport 监听器（orientation 通道）会读取的字段：`type` / `angle` + 事件。
 *
 * @see {@link getScreen} 获取 screen 对象的入口（含 `orientation` 字段）
 */
export type SafeScreenOrientation = {
  /** `screen.orientation.type`，如 `'portrait-primary'` / `'landscape-secondary'` */
  type?: string
  /** `screen.orientation.angle`，相对自然朝向的顺时针旋转角度（`0` / `90` / `180` / `270`） */
  angle?: number
  /** `screen.orientation.addEventListener`，注册事件 */
  addEventListener?: EventTarget['addEventListener']
  /** `screen.orientation.removeEventListener`，移除事件 */
  removeEventListener?: EventTarget['removeEventListener']
}

/**
 * 浏览器 screen 的最小安全子集类型。
 *
 * 仅声明 viewport 监听器会读取的字段：`orientation`。
 *
 * @see {@link getScreen} 安全读取全局 screen 的入口
 */
export type SafeScreen = {
  /** `screen.orientation`，指向 {@link SafeScreenOrientation} 子集 */
  orientation?: SafeScreenOrientation
}

/**
 * 安全地获取浏览器 screen 对象。
 *
 * 在 SSR 或非浏览器环境返回 `undefined`。
 * 返回值收窄为 {@link SafeScreen} 子集类型。
 *
 * @returns 浏览器环境返回 screen 的安全子集；非浏览器环境返回 `undefined`。
 *
 * @example
 * ```ts
 * const screen = getScreen()
 * if (screen?.orientation?.type?.startsWith('portrait')) {
 *   console.log('竖屏')
 * }
 * ```
 */
export function getScreen(): SafeScreen | undefined {
  if (typeof globalThis.screen === 'undefined') return undefined
  return globalThis.screen as unknown as SafeScreen
}
