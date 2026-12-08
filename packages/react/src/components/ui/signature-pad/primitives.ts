'use client'

import { SignaturePad } from '@ark-ui/react/signature-pad'
import type { ComponentProps } from 'react'

import { signaturePadRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext, withTranslations } from '#/components/shared/index.ts'

import { signaturePadTranslations } from './translations.ts'

export {
  SignaturePadContext,
  type SignaturePadContextProps,
  type SignaturePadDrawDetails,
  type SignaturePadDrawEndDetails,
  type SignaturePadDrawingOptions,
  SignaturePadHiddenInput as HiddenInput,
  type SignaturePadHiddenInputBaseProps,
  type SignaturePadHiddenInputProps as HiddenInputProps,
  type UseSignaturePadContext,
  type UseSignaturePadProps,
  type UseSignaturePadReturn,
  useSignaturePad,
  useSignaturePadContext,
} from '@ark-ui/react/signature-pad'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } =
  createStyleContext(signaturePadRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(SignaturePad.RootProvider, { styledPart: 'root' })
/** @element div */
export const Root = withTranslations(withProvider(SignaturePad.Root, 'root'), 'signaturePad', signaturePadTranslations)
/** @element button */
export const ClearTrigger = withContext(SignaturePad.ClearTrigger, 'clearTrigger')
/** @element div */
export const Control = withContext(SignaturePad.Control, 'control')
/** @element div */
export const Guide = withContext(SignaturePad.Guide, 'guide')
/** @element label */
export const Label = withContext(SignaturePad.Label, 'label')
/** @element svg */
export const Segment = withContext(SignaturePad.Segment, 'segment')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface ClearTriggerProps extends ComponentProps<typeof ClearTrigger> {}
export interface ControlProps extends ComponentProps<typeof Control> {}
export interface GuideProps extends ComponentProps<typeof Guide> {}
export interface LabelProps extends ComponentProps<typeof Label> {}
export interface SegmentProps extends ComponentProps<typeof Segment> {}

export const partAttrs = createPartAttrs(signaturePadRecipe, 'signature-pad')

export type Translations = NonNullable<ComponentProps<typeof SignaturePad.Root>['translations']>
