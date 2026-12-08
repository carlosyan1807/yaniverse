'use client'

import { PinInput } from '@ark-ui/react/pin-input'
import type { ComponentProps } from 'react'

import { pinInputRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext, withTranslations } from '#/components/shared/index.ts'

import { pinInputTranslations } from './translations.ts'

export {
  PinInputContext,
  type PinInputContextProps,
  PinInputHiddenInput as HiddenInput,
  type PinInputHiddenInputBaseProps,
  type PinInputHiddenInputProps as HiddenInputProps,
  type PinInputValueChangeDetails,
  type PinInputValueInvalidDetails,
  type UsePinInputContext,
  type UsePinInputProps,
  type UsePinInputReturn,
  usePinInput,
  usePinInputContext,
} from '@ark-ui/react/pin-input'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } =
  createStyleContext(pinInputRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(PinInput.RootProvider, { styledPart: 'root' })
export const Root = withTranslations(withProvider(PinInput.Root, 'root'), 'pinInput', pinInputTranslations)
/** @element div */
export const Control = withContext(PinInput.Control, 'control')
/** @element input */
export const Input = withContext(PinInput.Input, 'input')
/** @element label */
export const Label = withContext(PinInput.Label, 'label')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface ControlProps extends ComponentProps<typeof Control> {}
export interface InputProps extends ComponentProps<typeof Input> {}
export interface LabelProps extends ComponentProps<typeof Label> {}

export const partAttrs = createPartAttrs(pinInputRecipe, 'pin-input')

export type Translations = NonNullable<ComponentProps<typeof PinInput.Root>['translations']>
