'use client'

import { ark } from '@ark-ui/react/factory'
import type { ComponentProps } from 'react'

import { badgeRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

const { withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(badgeRecipe, {
  name: 'Badge',
  strict: false,
})

export const Root = withProvider(ark.div, 'root')

export const Content = withContext(ark.div, 'content')

export const partAttrs = createPartAttrs(badgeRecipe, 'badge')

export interface RootProps extends ComponentProps<typeof Root> {}

export interface ContentProps extends ComponentProps<typeof Content> {}

export { usePartProps, useStyleContext }
