'use client'

import { DateInput } from '@ark-ui/react/date-input'
import type { ComponentProps } from 'react'

import { dateInputRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext, withTranslations } from '#/components/shared/index.ts'

import { dateInputTranslations } from './translations.ts'

export {
  DateInputContext,
  type DateInputContextProps,
  type DateInputDateValue,
  type DateInputFocusChangeDetails,
  DateInputHiddenInput as HiddenInput,
  type DateInputHiddenInputBaseProps,
  type DateInputHiddenInputProps as HiddenInputProps,
  type DateInputPlaceholderChangeDetails,
  DateInputSegmentContext,
  type DateInputSegmentContextProps,
  type DateInputSelectionMode,
  type DateInputValueChangeDetails,
  type UseDateInputContext,
  type UseDateInputProps,
  type UseDateInputReturn,
  useDateInput,
  useDateInputContext,
} from '@ark-ui/react/date-input'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } =
  createStyleContext(dateInputRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(DateInput.RootProvider, { styledPart: 'root' })
export const Root = withTranslations(withProvider(DateInput.Root, 'root'), 'dateInput', dateInputTranslations)
/** @element div */
export const Control = withContext(DateInput.Control, 'control')
/** @element label */
export const Label = withContext(DateInput.Label, 'label')
/** @element span */
export const Segment = withContext(DateInput.Segment, 'segment')
/** @element div */
export const SegmentGroup = withContext(DateInput.SegmentGroup, 'segmentGroup')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface ControlProps extends ComponentProps<typeof Control> {}
export interface LabelProps extends ComponentProps<typeof Label> {}
export interface SegmentProps extends ComponentProps<typeof Segment> {}
export interface SegmentGroupProps extends ComponentProps<typeof SegmentGroup> {}

export const partAttrs = createPartAttrs(dateInputRecipe, 'date-input')

export type Translations = NonNullable<ComponentProps<typeof DateInput.Root>['translations']>
