'use client'

import { Accordion } from '@ark-ui/react/accordion'
import type { ComponentProps } from 'react'

import { accordionRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

export {
  AccordionContext,
  type AccordionContextProps,
  type AccordionFocusChangeDetails,
  AccordionItemContext,
  type AccordionItemContextProps,
  type AccordionValueChangeDetails,
  type UseAccordionContext,
  type UseAccordionItemContext,
  type UseAccordionProps,
  type UseAccordionReturn,
  useAccordion,
  useAccordionContext,
  useAccordionItemContext,
} from '@ark-ui/react/accordion'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } =
  createStyleContext(accordionRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(Accordion.RootProvider, { styledPart: 'root' })
/** @element div */
export const Root = withProvider(Accordion.Root, 'root')
/** @element div */
export const Item = withContext(Accordion.Item, 'item')
/** @element div */
export const ItemContent = withContext(Accordion.ItemContent, 'itemContent')
/** @element div */
export const ItemIndicator = withContext(Accordion.ItemIndicator, 'itemIndicator')
/** @element button */
export const ItemTrigger = withContext(Accordion.ItemTrigger, 'itemTrigger')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface ItemProps extends ComponentProps<typeof Item> {}
export interface ItemContentProps extends ComponentProps<typeof ItemContent> {}
export interface ItemIndicatorProps extends ComponentProps<typeof ItemIndicator> {}
export interface ItemTriggerProps extends ComponentProps<typeof ItemTrigger> {}

export const partAttrs = createPartAttrs(accordionRecipe, 'accordion')
