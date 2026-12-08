'use client'

import { ark } from '@ark-ui/react/factory'
import type { ComponentProps } from 'react'

import { linkRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

/** Link primitives：recipe part 的薄绑定（root / indicator）。无行为语义。 */
const { withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(linkRecipe, {
  name: 'Link',
})

export const Root = withProvider(ark.a, 'root')

export const Indicator = withContext(ark.span, 'indicator')

export const partAttrs = createPartAttrs(linkRecipe, 'link')

export { usePartProps, useStyleContext }

export interface RootProps extends ComponentProps<typeof Root> {}

export interface IndicatorProps extends ComponentProps<typeof Indicator> {}
