'use client'

import { Fieldset } from '@ark-ui/react/fieldset'
import type { ComponentProps } from 'react'

import { fieldsetRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

export {
  FieldsetContext,
  type FieldsetContextProps,
  type UseFieldsetContext,
  type UseFieldsetProps,
  type UseFieldsetReturn,
  useFieldset,
  useFieldsetContext,
} from '@ark-ui/react/fieldset'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } =
  createStyleContext(fieldsetRecipe)

export { usePartProps, useStyleContext }

/** @element fieldset */
export const RootProvider = withRootProvider(Fieldset.RootProvider, { styledPart: 'root' })
/** @element fieldset */
export const Root = withProvider(Fieldset.Root, 'root')
/** @element span */
export const ErrorText = withContext(Fieldset.ErrorText, 'errorText')
/** @element span */
export const HelperText = withContext(Fieldset.HelperText, 'helperText')
/** @element legend */
export const Legend = withContext(Fieldset.Legend, 'legend')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface ErrorTextProps extends ComponentProps<typeof ErrorText> {}
export interface HelperTextProps extends ComponentProps<typeof HelperText> {}
export interface LegendProps extends ComponentProps<typeof Legend> {}

export const partAttrs = createPartAttrs(fieldsetRecipe, 'fieldset')
