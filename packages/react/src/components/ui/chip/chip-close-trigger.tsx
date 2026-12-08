'use client'

import { IconX } from '#/components/icons/index.ts'
import { useRootTranslations } from '#/components/shared/index.ts'

import type { CloseTriggerProps } from './primitives.ts'
import { CloseTrigger, partAttrs } from './primitives.ts'
import { chipTranslations } from './translations.ts'
export interface ChipCloseTriggerProps extends CloseTriggerProps {}

/**
 * 默认显示关闭图标，可通过 `children` 替换。
 *
 * @element button
 *
 * @remarks
 * `aria-label` 优先级：显式值 > `Chip.Root` 的 `translations.closeTrigger` >
 * ConfigProvider `chip.translations` > 内建默认。
 */
export function ChipCloseTrigger({ children, 'aria-label': ariaLabel, ...rest }: ChipCloseTriggerProps) {
  const translations = useRootTranslations('chip', chipTranslations)

  return (
    <CloseTrigger {...partAttrs.closeTrigger} aria-label={ariaLabel ?? translations.closeTrigger} {...rest}>
      {children ?? <IconX />}
    </CloseTrigger>
  )
}

ChipCloseTrigger.displayName = 'ChipCloseTrigger'
