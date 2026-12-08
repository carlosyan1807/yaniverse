'use client'

import type { PressEffectProps } from './press-effect.tsx'
import { PressEffect } from './press-effect.tsx'

export interface RippleProps extends Omit<PressEffectProps, 'effect'> {}

/**
 * 固定 `effect="ripple"` 的快捷组件。
 *
 * @element div
 */
export function Ripple(props: RippleProps) {
  return <PressEffect {...props} effect="ripple" />
}

Ripple.displayName = 'Ripple'
