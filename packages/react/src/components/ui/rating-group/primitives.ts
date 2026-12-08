'use client'

import { RatingGroup } from '@ark-ui/react/rating-group'
import type { ComponentProps } from 'react'

import { ratingGroupRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext, withTranslations } from '#/components/shared/index.ts'

import { ratingGroupTranslations } from './translations.ts'

export {
  RatingGroupContext,
  type RatingGroupContextProps,
  RatingGroupHiddenInput as HiddenInput,
  type RatingGroupHiddenInputBaseProps,
  type RatingGroupHiddenInputProps as HiddenInputProps,
  type RatingGroupHoverChangeDetails,
  RatingGroupItemContext,
  type RatingGroupItemContextProps,
  type RatingGroupValueChangeDetails,
  type UseRatingGroupContext,
  type UseRatingGroupItemContext,
  type UseRatingGroupProps,
  type UseRatingGroupReturn,
  useRatingGroup,
  useRatingGroupContext,
  useRatingGroupItemContext,
} from '@ark-ui/react/rating-group'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } =
  createStyleContext(ratingGroupRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(RatingGroup.RootProvider, { styledPart: 'root' })
/** @element div */
export const Root = withTranslations(withProvider(RatingGroup.Root, 'root'), 'ratingGroup', ratingGroupTranslations)
export const Control = withContext(RatingGroup.Control, 'control')
/** @element span */
export const Item = withContext(RatingGroup.Item, 'item')
/** @element label */
export const Label = withContext(RatingGroup.Label, 'label')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface ControlProps extends ComponentProps<typeof Control> {}
export interface ItemProps extends ComponentProps<typeof Item> {}
export interface LabelProps extends ComponentProps<typeof Label> {}

export const partAttrs = createPartAttrs(ratingGroupRecipe, 'rating-group')

export type Translations = NonNullable<ComponentProps<typeof RatingGroup.Root>['translations']>
