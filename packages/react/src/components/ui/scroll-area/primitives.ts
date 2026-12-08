'use client'

import { ScrollArea } from '@ark-ui/react/scroll-area'
import type { ComponentProps } from 'react'

import { scrollAreaRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

export {
  ScrollAreaContext,
  type ScrollAreaContextProps,
  type ScrollAreaElementIds,
  type ScrollAreaScrollbarState,
  type ScrollAreaScrollToDetails,
  type ScrollAreaScrollToEdge,
  type ScrollAreaScrollToEdgeDetails,
  type UseScrollAreaContext,
  type UseScrollAreaProps,
  type UseScrollAreaReturn,
  useScrollArea,
  useScrollAreaContext,
} from '@ark-ui/react/scroll-area'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } =
  createStyleContext(scrollAreaRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(ScrollArea.RootProvider, { styledPart: 'root' })
export const Root = withProvider(ScrollArea.Root, 'root')
/** @element div */
export const Content = withContext(ScrollArea.Content, 'content')
/** @element div */
export const Corner = withContext(ScrollArea.Corner, 'corner')
export const Scrollbar = withContext(ScrollArea.Scrollbar, 'scrollbar')
export const Thumb = withContext(ScrollArea.Thumb, 'thumb')
/** @element div */
export const Viewport = withContext(ScrollArea.Viewport, 'viewport')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface ContentProps extends ComponentProps<typeof Content> {}
export interface CornerProps extends ComponentProps<typeof Corner> {}
export interface ScrollbarProps extends ComponentProps<typeof Scrollbar> {}
export interface ThumbProps extends ComponentProps<typeof Thumb> {}
export interface ViewportProps extends ComponentProps<typeof Viewport> {}

export const partAttrs = createPartAttrs(scrollAreaRecipe, 'scroll-area')
