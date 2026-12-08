'use client'

import { Clipboard } from '@ark-ui/react/clipboard'
import type { ComponentProps } from 'react'

import { clipboardRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext, withTranslations } from '#/components/shared/index.ts'

import { clipboardTranslations } from './translations.ts'

export {
  ClipboardContext,
  type ClipboardContextProps,
  type ClipboardCopyStatusDetails,
  type ClipboardValueChangeDetails,
  type UseClipboardContext,
  type UseClipboardProps,
  type UseClipboardReturn,
  useClipboard,
  useClipboardContext,
} from '@ark-ui/react/clipboard'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } =
  createStyleContext(clipboardRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(Clipboard.RootProvider, { styledPart: 'root' })
/** @element div */
export const Root = withTranslations(withProvider(Clipboard.Root, 'root'), 'clipboard', clipboardTranslations)
/** @element div */
export const Control = withContext(Clipboard.Control, 'control')
/** @element div */
export const Indicator = withContext(Clipboard.Indicator, 'indicator')
/** @element input */
export const Input = withContext(Clipboard.Input, 'input')
/** @element label */
export const Label = withContext(Clipboard.Label, 'label')
/** @element button */
export const Trigger = withContext(Clipboard.Trigger, 'trigger')
/** @element span */
export const ValueText = withContext(Clipboard.ValueText, 'valueText')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface ControlProps extends ComponentProps<typeof Control> {}
export interface IndicatorProps extends ComponentProps<typeof Indicator> {}
export interface InputProps extends ComponentProps<typeof Input> {}
export interface LabelProps extends ComponentProps<typeof Label> {}
export interface TriggerProps extends ComponentProps<typeof Trigger> {}
export interface ValueTextProps extends ComponentProps<typeof ValueText> {}

export const partAttrs = createPartAttrs(clipboardRecipe, 'clipboard')

export type Translations = NonNullable<ComponentProps<typeof Clipboard.Root>['translations']>
