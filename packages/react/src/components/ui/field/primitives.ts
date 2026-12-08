'use client'

import { Field } from '@ark-ui/react/field'
import type { ComponentProps } from 'react'

import { fieldRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

export {
  FieldContext,
  type FieldContextProps,
  type UseFieldContext,
  type UseFieldProps,
  type UseFieldReturn,
  useField,
  useFieldContext,
} from '@ark-ui/react/field'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(fieldRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(Field.RootProvider, { styledPart: 'root' })
/** @element div */
export const Root = withProvider(Field.Root, 'root')
/** @element span */
export const ErrorText = withContext(Field.ErrorText, 'errorText')
/** @element span */
export const HelperText = withContext(Field.HelperText, 'helperText')
export const Input = withContext(Field.Input, 'input')
/** @element none */
export const Item = withContext(Field.Item, 'item')
/** @element label */
export const Label = withContext(Field.Label, 'label')
/** @element span */
export const RequiredIndicator = withContext(Field.RequiredIndicator, 'requiredIndicator')
/** @element select */
export const Select = withContext(Field.Select, 'select')
export const Textarea = withContext(Field.Textarea, 'textarea')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface ErrorTextProps extends ComponentProps<typeof ErrorText> {}
export interface HelperTextProps extends ComponentProps<typeof HelperText> {}
export interface InputProps extends ComponentProps<typeof Input> {}
export interface ItemProps extends ComponentProps<typeof Item> {}
export interface LabelProps extends ComponentProps<typeof Label> {}
export interface RequiredIndicatorProps extends ComponentProps<typeof RequiredIndicator> {}
export interface SelectProps extends ComponentProps<typeof Select> {}
export interface TextareaProps extends ComponentProps<typeof Textarea> {}

export const partAttrs = createPartAttrs(fieldRecipe, 'field')
