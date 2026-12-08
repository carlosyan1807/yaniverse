'use client'

import { Marquee } from '@ark-ui/react/marquee'
import type { ComponentProps } from 'react'

import { marqueeRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext, withTranslations } from '#/components/shared/index.ts'

import { marqueeTranslations } from './translations.ts'

export {
  MarqueeContext,
  type MarqueeContextProps,
  type MarqueePauseStatusDetails,
  type MarqueeSide,
  type UseMarqueeContext,
  type UseMarqueeProps,
  type UseMarqueeReturn,
  useMarquee,
  useMarqueeContext,
} from '@ark-ui/react/marquee'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(marqueeRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(Marquee.RootProvider, { styledPart: 'root' })
/** @element div */
export const Root = withTranslations(withProvider(Marquee.Root, 'root'), 'marquee', marqueeTranslations)
/** @element div */
export const Content = withContext(Marquee.Content, 'content')
/** @element div */
export const Edge = withContext(Marquee.Edge, 'edge')
/** @element div */
export const Item = withContext(Marquee.Item, 'item')
/** @element div */
export const Viewport = withContext(Marquee.Viewport, 'viewport')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface ContentProps extends ComponentProps<typeof Content> {}
export interface EdgeProps extends ComponentProps<typeof Edge> {}
export interface ItemProps extends ComponentProps<typeof Item> {}
export interface ViewportProps extends ComponentProps<typeof Viewport> {}

export const partAttrs = createPartAttrs(marqueeRecipe, 'marquee')

export type Translations = NonNullable<ComponentProps<typeof Marquee.Root>['translations']>
