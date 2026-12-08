'use client'

import { ark } from '@ark-ui/react/factory'
import type { ComponentProps } from 'react'

import { calloutRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

/** Callout primitives：recipe part 的薄绑定（root / indicator / content / title / description / actions）。无行为语义。 */
const { withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(calloutRecipe, {
  name: 'Callout',
})

export const Root = withProvider(ark.div, 'root')

export const Indicator = withContext(ark.div, 'indicator')

export const Content = withContext(ark.div, 'content')

export const Title = withContext(ark.h5, 'title')

export const Description = withContext(ark.p, 'description')

export const Actions = withContext(ark.div, 'actions')

export const partAttrs = createPartAttrs(calloutRecipe, 'callout')

export { usePartProps, useStyleContext }

export interface RootProps extends ComponentProps<typeof Root> {}

export interface IndicatorProps extends ComponentProps<typeof Indicator> {}

export interface ContentProps extends ComponentProps<typeof Content> {}

export interface TitleProps extends ComponentProps<typeof Title> {}

export interface DescriptionProps extends ComponentProps<typeof Description> {}

export interface ActionsProps extends ComponentProps<typeof Actions> {}
