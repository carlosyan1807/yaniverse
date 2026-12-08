import type { SafeDocument } from './safe-document.ts'
import type { SafeScreen } from './safe-screen.ts'
import type { SafeVisualViewport } from './safe-visual-viewport.ts'

/**
 * 浏览器 window 的最小安全子集类型。
 *
 * 仅声明 toolkit 中各探测函数 / viewport 监听会读取的字段。
 * 新增探测函数若需读取 window 上其他字段，应在此类型显式补声明，
 * 让"安全读 window 这件事到底支撑了哪些探测"一目了然。
 *
 * @see {@link getWindow} 安全读取全局 window 的入口
 */
export type SafeWindow = {
  /**
   * `window.ontouchstart`，老式触摸能力探测入口。
   * 仅在该属性存在于 window 上时视为可用，未声明视为不存在。
   */
  ontouchstart?: unknown

  // ---- viewport 监听新增字段 ----

  /** `window.scrollX`，页面 X 滚动坐标 */
  scrollX?: number
  /** `window.scrollY`，页面 Y 滚动坐标 */
  scrollY?: number
  /** `window.innerWidth`，视口宽（CSS 像素） */
  innerWidth?: number
  /** `window.innerHeight`，视口高（CSS 像素） */
  innerHeight?: number
  /** `window.devicePixelRatio`，设备像素比 */
  devicePixelRatio?: number
  /** `window.matchMedia`，媒体查询入口（用于 orientation 兜底） */
  matchMedia?: (query: string) => { matches: boolean }
  /** `window.addEventListener`，注册事件 */
  addEventListener?: EventTarget['addEventListener']
  /** `window.removeEventListener`，移除事件 */
  removeEventListener?: EventTarget['removeEventListener']
  /** `window.document`，指向 {@link SafeDocument} 子集 */
  document?: SafeDocument
  /** `window.visualViewport`，指向 {@link SafeVisualViewport} 子集 */
  visualViewport?: SafeVisualViewport
  /** `window.screen`，指向 {@link SafeScreen} 子集 */
  screen?: SafeScreen
}

/**
 * 安全地获取浏览器 window 对象。
 *
 * 在 SSR 或其他非浏览器环境（无 `globalThis.window`）中返回 `undefined`，
 * 避免探测函数需要各自重复书写 `typeof window === 'undefined'` 守卫，
 * 与 {@link getNavigator} 风格保持一致。
 *
 * 返回值收窄为 {@link SafeWindow} 子集类型，让消费方仅能看到显式声明的字段。
 *
 * @returns 浏览器环境返回 window 的安全子集；非浏览器环境返回 `undefined`。
 *
 * @example
 * ```ts
 * const win = getWindow()
 * if (win && 'ontouchstart' in win) {
 *   console.log('touch supported')
 * }
 * ```
 */
export function getWindow(): SafeWindow | undefined {
  if (typeof globalThis.window === 'undefined') return undefined
  // 必须使用 `as unknown as` 强转：避免把全局 Window 的全部成员暴露给探测函数，
  // 收窄至 SafeWindow 子集以约束"读 window 这件事到底支撑了哪些探测"，
  // 新增字段需在此类型显式声明。
  return globalThis.window as unknown as SafeWindow
}
