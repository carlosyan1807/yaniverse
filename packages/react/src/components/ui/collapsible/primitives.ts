'use client'

import { Collapsible } from '@ark-ui/react/collapsible'
import type { ComponentProps } from 'react'

import { collapsibleRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

export {
  CollapsibleContext,
  type CollapsibleContextProps,
  type CollapsibleOpenChangeDetails,
  type UseCollapsibleContext,
  type UseCollapsibleProps,
  type UseCollapsibleReturn,
  useCollapsible,
  useCollapsibleContext,
} from '@ark-ui/react/collapsible'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } =
  createStyleContext(collapsibleRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(Collapsible.RootProvider, { styledPart: 'root' })
/** @element div */
export const Root = withProvider(Collapsible.Root, 'root')
/** @element div */
export const Content = withContext(Collapsible.Content, 'content')
/** @element div */
export const Indicator = withContext(Collapsible.Indicator, 'indicator')
/** @element button */
export const Trigger = withContext(Collapsible.Trigger, 'trigger')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface ContentProps extends ComponentProps<typeof Content> {}
export interface IndicatorProps extends ComponentProps<typeof Indicator> {}
export interface TriggerProps extends ComponentProps<typeof Trigger> {}

export const partAttrs = createPartAttrs(collapsibleRecipe, 'collapsible')
