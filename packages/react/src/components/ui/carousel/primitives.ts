'use client'

import { Carousel } from '@ark-ui/react/carousel'
import type { ComponentProps } from 'react'

import { carouselRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext, withTranslations } from '#/components/shared/index.ts'

import { carouselTranslations } from './translations.ts'

export {
  type CarouselAutoplayStatusDetails,
  CarouselContext,
  type CarouselContextProps,
  type CarouselDragStatusDetails,
  type CarouselPageChangeDetails,
  type UseCarouselContext,
  type UseCarouselProps,
  type UseCarouselReturn,
  useCarousel,
  useCarouselContext,
} from '@ark-ui/react/carousel'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } =
  createStyleContext(carouselRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(Carousel.RootProvider, { styledPart: 'root' })
/** @element div */
export const Root = withTranslations(withProvider(Carousel.Root, 'root'), 'carousel', carouselTranslations)
/** @element span */
export const AutoplayIndicator = withContext(Carousel.AutoplayIndicator, 'autoplayIndicator')
/** @element button */
export const AutoplayTrigger = withContext(Carousel.AutoplayTrigger, 'autoplayTrigger')
/** @element div */
export const Control = withContext(Carousel.Control, 'control')
/** @element button */
export const Indicator = withContext(Carousel.Indicator, 'indicator')
/** @element div */
export const IndicatorGroup = withContext(Carousel.IndicatorGroup, 'indicatorGroup')
/** @element div */
export const Item = withContext(Carousel.Item, 'item')
/** @element div */
export const ItemGroup = withContext(Carousel.ItemGroup, 'itemGroup')
/** @element button */
export const NextTrigger = withContext(Carousel.NextTrigger, 'nextTrigger')
/** @element button */
export const PrevTrigger = withContext(Carousel.PrevTrigger, 'prevTrigger')
/** @element span */
export const ProgressText = withContext(Carousel.ProgressText, 'progressText')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface AutoplayIndicatorProps extends ComponentProps<typeof AutoplayIndicator> {}
export interface AutoplayTriggerProps extends ComponentProps<typeof AutoplayTrigger> {}
export interface ControlProps extends ComponentProps<typeof Control> {}
export interface IndicatorProps extends ComponentProps<typeof Indicator> {}
export interface IndicatorGroupProps extends ComponentProps<typeof IndicatorGroup> {}
export interface ItemProps extends ComponentProps<typeof Item> {}
export interface ItemGroupProps extends ComponentProps<typeof ItemGroup> {}
export interface NextTriggerProps extends ComponentProps<typeof NextTrigger> {}
export interface PrevTriggerProps extends ComponentProps<typeof PrevTrigger> {}
export interface ProgressTextProps extends ComponentProps<typeof ProgressText> {}

export const partAttrs = createPartAttrs(carouselRecipe, 'carousel')

export type Translations = NonNullable<ComponentProps<typeof Carousel.Root>['translations']>
