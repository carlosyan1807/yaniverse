'use client'

import type { ComponentProps } from 'react'

import { withTranslations } from '#/components/shared/index.ts'

import type { RootProps } from './primitives.ts'
import { partAttrs, Root } from './primitives.ts'
import { chipTranslations } from './translations.ts'

function ChipRootImpl({ children, ...rest }: RootProps) {
  return (
    <Root {...partAttrs.root} {...rest}>
      {children}
    </Root>
  )
}

/**
 * `translations` 只通过上下文提供给子件，不写入 DOM。
 *
 * @element div
 */
export const ChipRoot = withTranslations(ChipRootImpl, 'chip', chipTranslations, { forward: false })
export interface ChipRootProps extends ComponentProps<typeof ChipRoot> {}
