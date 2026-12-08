'use client'

import { ark } from '@ark-ui/react/factory'
import type { ComponentProps } from 'react'

import { dividerRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

/** Divider primitives：recipe part 的薄绑定（root 线体 / content 中缝）。无行为语义。 */
const { withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(dividerRecipe, {
  name: 'Divider',
})

export const Root = withProvider(ark.div, 'root')

export const Content = withContext(ark.span, 'content')

export const partAttrs = createPartAttrs(dividerRecipe, 'divider')

export { usePartProps, useStyleContext }

export interface RootProps extends ComponentProps<typeof Root> {}

export interface ContentProps extends ComponentProps<typeof Content> {}
