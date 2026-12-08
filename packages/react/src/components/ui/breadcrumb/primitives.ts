'use client'

import { ark } from '@ark-ui/react/factory'
import type { ComponentProps } from 'react'

import { breadcrumbRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

/** Breadcrumb primitives：recipe part 的薄绑定（root / list / item / separator / ellipsis）。无行为语义。 */
const { withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(breadcrumbRecipe, {
  name: 'Breadcrumb',
})

export const Root = withProvider(ark.nav, 'root')

export const List = withContext(ark.ol, 'list')

export const Item = withContext(ark.li, 'item')

export const Separator = withContext(ark.li, 'separator')

export const Ellipsis = withContext(ark.button, 'ellipsis')

export const partAttrs = createPartAttrs(breadcrumbRecipe, 'breadcrumb')

export { usePartProps, useStyleContext }

export interface RootProps extends ComponentProps<typeof Root> {}

export interface ListProps extends ComponentProps<typeof List> {}

export interface ItemProps extends ComponentProps<typeof Item> {}

export interface SeparatorProps extends ComponentProps<typeof Separator> {}

export interface EllipsisProps extends ComponentProps<typeof Ellipsis> {}
