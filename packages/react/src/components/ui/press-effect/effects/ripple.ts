import { RIPPLE_SOLID_STOP } from '@yaniverse/design/recipes'

import { playRadial } from './radial.ts'
import type { EasingDecl, EffectDriver, PressPlayInput } from './types.ts'

/** ripple 调参：实心径向扩散，实色核心包络（羽化补偿，见 RIPPLE_SOLID_STOP） */
export const rippleEasing: EasingDecl = { token: '--ease-out-slow', fallback: 'cubic-bezier(0, 0, 0.5, 1)' }

const COVER_SCALE = 1 / RIPPLE_SOLID_STOP

export const rippleDriver: EffectDriver = {
  play(layer: HTMLElement, input: PressPlayInput): void {
    playRadial(layer, { ...input, coverScale: COVER_SCALE })
  },
}
