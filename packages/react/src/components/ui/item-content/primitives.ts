'use client'

import { ark } from '@ark-ui/react/factory'
import type { ComponentProps, ReactNode } from 'react'

import { itemContentRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(
  itemContentRecipe,
  { name: 'ItemContent' },
)

const StyleBridge = ({ children }: { children?: ReactNode }) => children

export const StyleProvider = withRootProvider(StyleBridge)

export const Root = withProvider(ark.div, 'root')

export const Before = withContext(ark.div, 'before')

export const Leading = withContext(ark.div, 'leading')

export const Content = withContext(ark.div, 'content')

export const Title = withContext(ark.div, 'title')

export const Description = withContext(ark.p, 'description')

export const Trailing = withContext(ark.div, 'trailing')

export const After = withContext(ark.div, 'after')

export const partAttrs = createPartAttrs(itemContentRecipe, 'item-content')

export { usePartProps, useStyleContext }

export interface StyleProviderProps {
  children?: ReactNode
}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface BeforeProps extends ComponentProps<typeof Before> {}
export interface LeadingProps extends ComponentProps<typeof Leading> {}
export interface ContentProps extends ComponentProps<typeof Content> {}
export interface TitleProps extends ComponentProps<typeof Title> {}
export interface DescriptionProps extends ComponentProps<typeof Description> {}
export interface TrailingProps extends ComponentProps<typeof Trailing> {}
export interface AfterProps extends ComponentProps<typeof After> {}
