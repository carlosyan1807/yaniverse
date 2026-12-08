import type { EasingDecl, EffectDriver, PressPlayInput } from './types.ts'

/**
 * bar：底部触点线（线语气场景如菜单行/分段用）。
 *
 * 一维几何：宽 = 2 × 触点到最远水平边缘距离（覆盖整宽），以触点 x 为中心
 * `scaleX(0→1)` 展开（默认 transform-origin 即层中心 = 触点 x，无需另设）。
 * 高度/贴底由 recipe 表达（`bottom-0 h-0.5`），显隐走 `data-press` 通道。
 */
export const barEasing: EasingDecl = { token: '--ease-out-slow', fallback: 'cubic-bezier(0, 0, 0.5, 1)' }

export const barDriver: EffectDriver = {
  play(layer: HTMLElement, input: PressPlayInput): void {
    const { origin, width, duration, easing } = input
    const half = Math.max(origin.x, width - origin.x)
    layer.style.left = `${origin.x - half}px`
    layer.style.width = `${half * 2}px`
    layer.animate?.([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], {
      duration,
      easing,
      fill: 'forwards',
    })
  },
}
