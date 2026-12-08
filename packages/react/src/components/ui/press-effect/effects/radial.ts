import type { PressPlayInput } from './types.ts'

/**
 * 径向引擎（ripple / ring 共用）：几何 + 生长 keyframes。
 *
 * 直径 = 2 × 原点到触发元素最远角距离 × coverScale，保证圆形扩散覆盖触发元素：
 * - 实心绘制（ripple）：羽化带不算覆盖，coverScale 取 `1 / RIPPLE_SOLID_STOP`，
 *   让渐变实色截止圈够到最远角（中心点击与边缘点击视觉一致的根因修复）；
 * - 描边绘制（ring）：笔触即边缘，coverScale 取 1。
 *
 * 动画为 `translate(原点→中心) scale(0→1)` 向心迁移；soft-edge 羽化由 recipe 的
 * radial-gradient 承担，不进尺寸算法。`layer.animate?.` 容忍无 WAAPI 环境
 *（JSDOM：几何照落行内样式，动画跳过，`data-press` opacity 通道照常工作）。
 */
export function computeRadialSize(
  origin: { x: number; y: number },
  width: number,
  height: number,
  coverScale: number,
): number {
  const offsetX = Math.max(origin.x, width - origin.x)
  const offsetY = Math.max(origin.y, height - origin.y)
  return Math.hypot(offsetX, offsetY) * 2 * coverScale
}

export function playRadial(layer: HTMLElement, input: PressPlayInput & { coverScale: number }): void {
  const { origin, width, height, duration, easing, coverScale } = input
  const size = computeRadialSize(origin, width, height, coverScale)
  layer.style.left = `${origin.x - size / 2}px`
  layer.style.top = `${origin.y - size / 2}px`
  layer.style.width = `${size}px`
  layer.style.height = `${size}px`
  const dx = width / 2 - origin.x
  const dy = height / 2 - origin.y
  layer.animate?.(
    [{ transform: 'translate(0px, 0px) scale(0)' }, { transform: `translate(${dx}px, ${dy}px) scale(1)` }],
    { duration, easing, fill: 'forwards' },
  )
}
