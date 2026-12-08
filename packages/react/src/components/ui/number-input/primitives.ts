'use client'

import { ark } from '@ark-ui/react/factory'
import { NumberInput } from '@ark-ui/react/number-input'
import type { ComponentProps } from 'react'

import { numberInputRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext, withTranslations } from '#/components/shared/index.ts'

import { numberInputTranslations } from './translations.ts'

export {
  NumberInputContext,
  type NumberInputContextProps,
  type NumberInputFocusChangeDetails,
  type NumberInputValueChangeDetails,
  type NumberInputValueInvalidDetails,
  type UseNumberInputContext,
  type UseNumberInputProps,
  type UseNumberInputReturn,
  useNumberInput,
  useNumberInputContext,
} from '@ark-ui/react/number-input'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } =
  createStyleContext(numberInputRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(NumberInput.RootProvider, { styledPart: 'root' })
/** @element div */
export const Root = withTranslations(withProvider(NumberInput.Root, 'root'), 'numberInput', numberInputTranslations)
/** @element div */
export const Control = withContext(NumberInput.Control, 'control')
export const DecrementTrigger = withContext(NumberInput.DecrementTrigger, 'decrementTrigger')
export const IncrementTrigger = withContext(NumberInput.IncrementTrigger, 'incrementTrigger')
/** @element input */
export const Input = withContext(NumberInput.Input, 'input', ['size'] as const)
/** @element label */
export const Label = withContext(NumberInput.Label, 'label')
/** @element div */
export const Scrubber = withContext(NumberInput.Scrubber, 'scrubber')
/** @element span */
export const ValueText = withContext(NumberInput.ValueText, 'valueText')
export const Leading = withContext(ark.div, 'leading')
export const Trailing = withContext(ark.div, 'trailing')
export const StepperGroup = withContext(ark.div, 'stepperGroup')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface ControlProps extends ComponentProps<typeof Control> {}
export interface DecrementTriggerProps extends ComponentProps<typeof DecrementTrigger> {}
export interface IncrementTriggerProps extends ComponentProps<typeof IncrementTrigger> {}
export interface InputProps extends ComponentProps<typeof Input> {}
export interface LabelProps extends ComponentProps<typeof Label> {}
export interface ScrubberProps extends ComponentProps<typeof Scrubber> {}
export interface ValueTextProps extends ComponentProps<typeof ValueText> {}
export interface LeadingProps extends ComponentProps<typeof Leading> {}
export interface TrailingProps extends ComponentProps<typeof Trailing> {}
export interface StepperGroupProps extends ComponentProps<typeof StepperGroup> {}

export const partAttrs = createPartAttrs(numberInputRecipe, 'number-input')

export interface Translations extends NonNullable<ComponentProps<typeof NumberInput.Root>['translations']> {}
