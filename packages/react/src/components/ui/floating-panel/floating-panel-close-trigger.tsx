'use client'

import { useRootTranslations } from '#/components/shared/index.ts'

import type { CloseTriggerProps } from './primitives.ts'
import { CloseTrigger, partAttrs } from './primitives.ts'
import { floatingPanelTranslations } from './translations.ts'

export interface FloatingPanelCloseTriggerProps extends CloseTriggerProps {}

// zag 把 aria-label 硬编码为 "Close Window"，且 translations 没有对应键；
// 因此封装层补默认文案，消费侧显式 aria-label 仍可覆盖。
/**
 * 默认使用配置文案作为 `aria-label`。
 *
 * @element button
 */
export function FloatingPanelCloseTrigger(props: FloatingPanelCloseTriggerProps) {
  const { closeTriggerLabel } = useRootTranslations('floatingPanel', floatingPanelTranslations)

  return <CloseTrigger {...partAttrs.closeTrigger} aria-label={closeTriggerLabel} {...props} />
}

FloatingPanelCloseTrigger.displayName = 'FloatingPanelCloseTrigger'
