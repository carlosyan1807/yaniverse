import type { EffectDriver } from './types.ts'

/**
 * dim：整面罩染（面状触发器如 menu/select 行、卡片用）。
 *
 * 纯 CSS 特效——显隐全走 `data-press` opacity 通道（recipe 的 `inset-0 bg-current`），
 * `play` 为空操作，无几何、无 WAAPI。无 easing 声明（过渡节拍归 recipe）。
 */
export const dimDriver: EffectDriver = {
  play(): void {},
}
