'use client'

import { Toc } from '@ark-ui/react/toc'
import type { ComponentProps } from 'react'

import { tocRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

export {
  type TocActiveChangeDetails,
  TocContext,
  type TocContextProps,
  type TocItemData,
  type UseTocContext,
  type UseTocProps,
  type UseTocReturn,
  useToc,
  useTocContext,
} from '@ark-ui/react/toc'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(tocRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(Toc.RootProvider, { styledPart: 'root' })
/** @element div */
export const Root = withProvider(Toc.Root, 'root')
/** @element article */
export const Content = withContext(Toc.Content, 'content')
export const Indicator = withContext(Toc.Indicator, 'indicator')
/** @element li */
export const Item = withContext(Toc.Item, 'item')
/** @element a */
export const Link = withContext(Toc.Link, 'link')
export const List = withContext(Toc.List, 'list')
/** @element nav */
export const Nav = withContext(Toc.Nav, 'nav')
/** @element h2 */
export const Title = withContext(Toc.Title, 'title')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface ContentProps extends ComponentProps<typeof Content> {}
export interface IndicatorProps extends ComponentProps<typeof Indicator> {}
export interface ItemProps extends ComponentProps<typeof Item> {}
export interface LinkProps extends ComponentProps<typeof Link> {}
export interface ListProps extends ComponentProps<typeof List> {}
export interface NavProps extends ComponentProps<typeof Nav> {}
export interface TitleProps extends ComponentProps<typeof Title> {}

export const partAttrs = createPartAttrs(tocRecipe, 'toc')
