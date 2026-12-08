import { playRadial } from './radial.ts'
import type { EasingDecl, EffectDriver, PressPlayInput } from './types.ts'

/**
 * ring 调参：描边圆环扩散（点状触发器如 IconButton/FAB 用）。
 *
 * 与 ripple 共享径向引擎，差别只在绘制（recipe 的空心 border 代替实心渐变）；
 * 笔触即边缘，coverScale 取 1（无羽化可补偿）。显隐与 ripple 同通道
 *（按住停留、`data-press` opacity，松手消退）。
 */
export const ringEasing: EasingDecl = { token: '--ease-out-slow', fallback: 'cubic-bezier(0, 0, 0.5, 1)' }

export const ringDriver: EffectDriver = {
  play(layer: HTMLElement, input: PressPlayInput): void {
    playRadial(layer, { ...input, coverScale: 1 })
  },
}
