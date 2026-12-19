'use client'

import type { RootProps } from './primitives.ts'
import { Layer, partAttrs, Root } from './primitives.ts'
import { usePressEffect } from './use-press-effect.ts'

export interface PressEffectProps extends Pick<RootProps, 'effect' | 'className' | 'style'> {
  /**
   * 禁用按压反馈；禁用时不渲染任何节点。
   *
   * @defaultValue `false`
   */
  disabled?: boolean
  /**
   * 生长时长（毫秒）；仅影响生长段，明灭节拍由效果类型决定。
   *
   * @defaultValue `300`
   */
  duration?: number
}

/**
 * 放入带 `relative` 定位的触发容器内即可生效，容器无需接线；
 * 装饰层对辅助技术隐藏。
 *
 * @element div
 */
export function PressEffect(props: PressEffectProps) {
  const { effect = 'ripple', disabled = false, duration, className, style } = props

  const { pressed, pressRef, layerRef } = usePressEffect({
    effect,
    disabled,
    ...(duration !== undefined ? { duration } : {}),
  })

  if (disabled) return null

  return (
    <Root ref={pressRef} effect={effect} {...partAttrs.root} className={className} style={style} aria-hidden="true">
      <Layer ref={layerRef} {...partAttrs.layer} data-press={pressed || undefined} />
    </Root>
  )
}

PressEffect.displayName = 'PressEffect'
