'use client'

import { RadioGroup } from '@ark-ui/react/radio-group'
import type { ComponentProps } from 'react'

import { radioGroupRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

export {
  RadioGroupContext,
  type RadioGroupContextProps,
  RadioGroupItemContext,
  type RadioGroupItemContextProps,
  RadioGroupItemHiddenInput as ItemHiddenInput,
  type RadioGroupItemHiddenInputBaseProps,
  type RadioGroupItemHiddenInputProps as ItemHiddenInputProps,
  type RadioGroupValueChangeDetails,
  type UseRadioGroupContext,
  type UseRadioGroupItemContext,
  type UseRadioGroupProps,
  type UseRadioGroupReturn,
  useRadioGroup,
  useRadioGroupContext,
  useRadioGroupItemContext,
} from '@ark-ui/react/radio-group'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } =
  createStyleContext(radioGroupRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(RadioGroup.RootProvider, { styledPart: 'root' })
export const Root = withProvider(RadioGroup.Root, 'root')
export const Indicator = withContext(RadioGroup.Indicator, 'indicator')
export const Item = withContext(RadioGroup.Item, 'item')
export const ItemControl = withContext(RadioGroup.ItemControl, 'itemControl')
/** @element span */
export const ItemText = withContext(RadioGroup.ItemText, 'itemText')
/** @element span */
export const Label = withContext(RadioGroup.Label, 'label')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface IndicatorProps extends ComponentProps<typeof Indicator> {}
export interface ItemProps extends ComponentProps<typeof Item> {}
export interface ItemControlProps extends ComponentProps<typeof ItemControl> {}
export interface ItemTextProps extends ComponentProps<typeof ItemText> {}
export interface LabelProps extends ComponentProps<typeof Label> {}

export const partAttrs = createPartAttrs(radioGroupRecipe, 'radio-group')
