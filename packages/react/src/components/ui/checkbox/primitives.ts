'use client'

import { Checkbox } from '@ark-ui/react/checkbox'
import type { ComponentProps } from 'react'

import { checkboxRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

export {
  type CheckboxCheckedChangeDetails,
  type CheckboxCheckedState,
  CheckboxContext,
  type CheckboxContextProps,
  CheckboxHiddenInput as HiddenInput,
  type CheckboxHiddenInputProps as HiddenInputProps,
  type UseCheckboxContext,
  type UseCheckboxGroupContext,
  type UseCheckboxGroupProps,
  type UseCheckboxGroupReturn,
  type UseCheckboxProps,
  type UseCheckboxReturn,
  useCheckbox,
  useCheckboxContext,
  useCheckboxGroup,
  useCheckboxGroupContext,
} from '@ark-ui/react/checkbox'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } =
  createStyleContext(checkboxRecipe)

export { usePartProps, useStyleContext }

/** @element label */
export const RootProvider = withRootProvider(Checkbox.RootProvider, { styledPart: 'root' })
export const Root = withProvider(Checkbox.Root, 'root')
/** @element div */
export const Control = withContext(Checkbox.Control, 'control')
export const Group = withProvider(Checkbox.Group, 'group')
export const Indicator = withContext(Checkbox.Indicator, 'indicator')
/** @element span */
export const Label = withContext(Checkbox.Label, 'label')
export const GroupProvider = withRootProvider(Checkbox.GroupProvider, { styledPart: 'group' })

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface ControlProps extends ComponentProps<typeof Control> {}
export interface GroupProps extends ComponentProps<typeof Group> {}
export interface IndicatorProps extends ComponentProps<typeof Indicator> {}
export interface LabelProps extends ComponentProps<typeof Label> {}
export interface GroupProviderProps extends ComponentProps<typeof GroupProvider> {}

export const partAttrs = createPartAttrs(checkboxRecipe, 'checkbox')
