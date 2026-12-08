/**
 * 浏览器 visualViewport 的最小安全子集类型。
 *
 * 仅声明 viewport 监听器会读取的字段：尺寸 / 偏移 / 事件。
 * 在桌面浏览器（无 pinch zoom、无虚拟键盘）中 `visualViewport` 仍存在但
 * `width/height` 等于 `window.innerWidth/Height`、`offsetLeft/Top` 为 `0`。
 *
 * @see {@link getVisualViewport} 安全读取全局 visualViewport 的入口
 */
export type SafeVisualViewport = {
  /** `visualViewport.width`，视口可见区宽（CSS 像素） */
  width?: number
  /** `visualViewport.height`，视口可见区高（CSS 像素） */
  height?: number
  /** `visualViewport.offsetLeft`，相对 layout viewport 的 X 偏移 */
  offsetLeft?: number
  /** `visualViewport.offsetTop`，相对 layout viewport 的 Y 偏移 */
  offsetTop?: number
  /** `visualViewport.scale`，pinch zoom 缩放比例（未缩放为 1） */
  scale?: number
  /** `visualViewport.addEventListener`，注册事件 */
  addEventListener?: EventTarget['addEventListener']
  /** `visualViewport.removeEventListener`，移除事件 */
  removeEventListener?: EventTarget['removeEventListener']
}

/**
 * 安全地获取浏览器 visualViewport 对象。
 *
 * 在 SSR 或不支持 VisualViewport API 的环境返回 `undefined`。
 * 返回值收窄为 {@link SafeVisualViewport} 子集类型。
 *
 * @returns 浏览器环境返回 visualViewport 的安全子集；不支持或非浏览器环境返回 `undefined`。
 *
 * @example
 * ```ts
 * const vv = getVisualViewport()
 * if (vv?.height && vv.height < window.innerHeight) {
 *   console.log('虚拟键盘可能弹出')
 * }
 * ```
 */
export function getVisualViewport(): SafeVisualViewport | undefined {
  if (typeof globalThis.visualViewport === 'undefined') return undefined
  return globalThis.visualViewport as unknown as SafeVisualViewport
}
