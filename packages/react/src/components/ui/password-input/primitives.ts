'use client'

import { ark } from '@ark-ui/react/factory'
import { PasswordInput } from '@ark-ui/react/password-input'
import type { ComponentProps } from 'react'

import { passwordInputRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext, withTranslations } from '#/components/shared/index.ts'

import { passwordInputTranslations } from './translations.ts'

export {
  PasswordInputContext,
  type PasswordInputContextProps,
  type PasswordInputVisibilityChangeDetails,
  type UsePasswordInputContext,
  type UsePasswordInputProps,
  type UsePasswordInputReturn,
  usePasswordInput,
  usePasswordInputContext,
} from '@ark-ui/react/password-input'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } =
  createStyleContext(passwordInputRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(PasswordInput.RootProvider, { styledPart: 'root' })
/** @element div */
export const Root = withTranslations(
  withProvider(PasswordInput.Root, 'root'),
  'passwordInput',
  passwordInputTranslations,
)
/** @element div */
export const Control = withContext(PasswordInput.Control, 'control')
export const Indicator = withContext(PasswordInput.Indicator, 'indicator')
/** @element input */
export const Input = withContext(PasswordInput.Input, 'input', ['size'] as const)
/** @element label */
export const Label = withContext(PasswordInput.Label, 'label')
export const VisibilityTrigger = withContext(PasswordInput.VisibilityTrigger, 'visibilityTrigger')
export const Leading = withContext(ark.div, 'leading')
export const Trailing = withContext(ark.div, 'trailing')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface ControlProps extends ComponentProps<typeof Control> {}
export interface IndicatorProps extends ComponentProps<typeof Indicator> {}
export interface InputProps extends ComponentProps<typeof Input> {}
export interface LabelProps extends ComponentProps<typeof Label> {}
export interface VisibilityTriggerProps extends ComponentProps<typeof VisibilityTrigger> {}
export interface LeadingProps extends ComponentProps<typeof Leading> {}
export interface TrailingProps extends ComponentProps<typeof Trailing> {}

export const partAttrs = createPartAttrs(passwordInputRecipe, 'password-input')

export interface Translations extends NonNullable<ComponentProps<typeof PasswordInput.Root>['translations']> {}
