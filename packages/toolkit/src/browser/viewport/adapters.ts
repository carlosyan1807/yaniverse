import { getDocument } from '../safe-dom/safe-document.ts'
import { getScreen } from '../safe-dom/safe-screen.ts'
import { getVisualViewport } from '../safe-dom/safe-visual-viewport.ts'
import { getWindow } from '../safe-dom/safe-window.ts'

/**
 * Viewport 原生读取 adapter 层。
 *
 * emitter 内部 **不得** 直接读 `globalThis.window` /
 * `globalThis.document` / `globalThis.visualViewport` / `globalThis.screen`
 * 上的字段，必须经此模块的 adapter 间接调用。单测通过 `vi.spyOn(adapters, ...)`
 * 替换实现，避免 jsdom 不模拟 `window.scrollX/Y` 的限制。
 *
 * 所有 adapter 通过 {@link getWindow} / {@link getDocument} /
 * {@link getVisualViewport} / {@link getScreen} 安全访问 DOM 全局对象，
 * SSR 或非浏览器环境返回占位零值（不抛错）。
 *
 * 全局宿主 API（`requestAnimationFrame` / `performance` 等）不在本层职责内，
 * 由 emitter 直接经 `globalThis` 调用，与 toolkit 既有模块（如 sleep.ts）一致。
 */

/**
 * 页面 X 滚动坐标。SSR 或不可用返回 `0`。
 */
export function getWindowScrollX(): number {
  return getWindow()?.scrollX ?? 0
}

/**
 * 页面 Y 滚动坐标。SSR 或不可用返回 `0`。
 */
export function getWindowScrollY(): number {
  return getWindow()?.scrollY ?? 0
}

/**
 * 视口宽（CSS 像素）。
 *
 * 优先取 `visualViewport.width`（移动端 pinch zoom 后真实可见区），
 * fallback `window.innerWidth`。SSR 返回 `0`。
 */
export function getViewportWidth(): number {
  const vv = getVisualViewport()
  if (vv?.width && vv.width > 0) return vv.width
  return getWindow()?.innerWidth ?? 0
}

/**
 * 视口高（CSS 像素）。
 *
 * 优先取 `visualViewport.height`（VKBD 弹起后真实可见区），
 * fallback `window.innerHeight`。SSR 返回 `0`。
 */
export function getViewportHeight(): number {
  const vv = getVisualViewport()
  if (vv?.height && vv.height > 0) return vv.height
  return getWindow()?.innerHeight ?? 0
}

/**
 * 视口相对 layout viewport 的 X 偏移（`visualViewport.offsetLeft`）。
 * 桌面或 SSR 返回 `0`。
 */
export function getVisualViewportOffsetX(): number {
  return getVisualViewport()?.offsetLeft ?? 0
}

/**
 * 视口相对 layout viewport 的 Y 偏移（`visualViewport.offsetTop`）。
 * 桌面或 SSR 返回 `0`。
 */
export function getVisualViewportOffsetY(): number {
  return getVisualViewport()?.offsetTop ?? 0
}

/**
 * pinch zoom 缩放比例（`visualViewport.scale`）。
 *
 * 桌面 / 不支持 VisualViewport / SSR 返回 `1`（未缩放语义）。
 */
export function getVisualViewportScale(): number {
  return getVisualViewport()?.scale ?? 1
}

/**
 * 设备像素比。SSR 返回 `1`（避免 0 触发奇怪比例运算）。
 */
export function getDpr(): number {
  return getWindow()?.devicePixelRatio ?? 1
}

/**
 * 屏幕方向。SSR 返回 `'portrait'`（保守默认）。
 */
export function getOrientation(): 'portrait' | 'landscape' {
  const screenOrientation = getScreen()?.orientation?.type
  if (screenOrientation) {
    return screenOrientation.startsWith('portrait') ? 'portrait' : 'landscape'
  }
  // 退化：matchMedia 方向探测
  const matchMedia = getWindow()?.matchMedia
  if (matchMedia) {
    return matchMedia('(orientation: portrait)').matches ? 'portrait' : 'landscape'
  }
  return 'portrait'
}

/**
 * 屏幕朝向角度（`screen.orientation.angle`），相对自然朝向的顺时针旋转角度。
 *
 * 与 {@link getOrientation} 的二元折叠互补：`portrait-secondary`（倒置竖屏）
 * 与 `portrait-primary` 同为 `'portrait'`，仅角度（`180` vs `0`）可区分。
 * 不支持 Screen Orientation API 或 SSR 返回 `0`。
 */
export function getOrientationAngle(): number {
  return getScreen()?.orientation?.angle ?? 0
}

/**
 * 页面可见性。`document.visibilityState` 折叠为二元；SSR 返回 `'hidden'`（保守）。
 */
export function getVisibility(): 'visible' | 'hidden' {
  return getDocument()?.visibilityState === 'visible' ? 'visible' : 'hidden'
}

export const viewportAdapters = {
  getWindowScrollX,
  getWindowScrollY,
  getViewportWidth,
  getViewportHeight,
  getVisualViewportOffsetX,
  getVisualViewportOffsetY,
  getVisualViewportScale,
  getDpr,
  getOrientation,
  getOrientationAngle,
  getVisibility,
}
