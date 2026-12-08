'use client'

import { Editable } from '@ark-ui/react/editable'
import type { ComponentProps } from 'react'

import { editableRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext, withTranslations } from '#/components/shared/index.ts'

import { editableTranslations } from './translations.ts'

export {
  EditableContext,
  type EditableContextProps,
  type EditableEditChangeDetails,
  type EditableFocusOutsideEvent,
  type EditableInteractOutsideEvent,
  type EditablePointerDownOutsideEvent,
  type EditableValueChangeDetails,
  type UseEditableContext,
  type UseEditableProps,
  type UseEditableReturn,
  useEditable,
  useEditableContext,
} from '@ark-ui/react/editable'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } =
  createStyleContext(editableRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(Editable.RootProvider, { styledPart: 'root' })
/** @element div */
export const Root = withTranslations(withProvider(Editable.Root, 'root'), 'editable', editableTranslations)
/** @element div */
export const Area = withContext(Editable.Area, 'area')
/** @element button */
export const CancelTrigger = withContext(Editable.CancelTrigger, 'cancelTrigger')
/** @element div */
export const Control = withContext(Editable.Control, 'control')
/** @element button */
export const EditTrigger = withContext(Editable.EditTrigger, 'editTrigger')
/** @element input */
export const Input = withContext(Editable.Input, 'input')
/** @element label */
export const Label = withContext(Editable.Label, 'label')
/** @element span */
export const Preview = withContext(Editable.Preview, 'preview')
/** @element button */
export const SubmitTrigger = withContext(Editable.SubmitTrigger, 'submitTrigger')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface AreaProps extends ComponentProps<typeof Area> {}
export interface CancelTriggerProps extends ComponentProps<typeof CancelTrigger> {}
export interface ControlProps extends ComponentProps<typeof Control> {}
export interface EditTriggerProps extends ComponentProps<typeof EditTrigger> {}
export interface InputProps extends ComponentProps<typeof Input> {}
export interface LabelProps extends ComponentProps<typeof Label> {}
export interface PreviewProps extends ComponentProps<typeof Preview> {}
export interface SubmitTriggerProps extends ComponentProps<typeof SubmitTrigger> {}

export const partAttrs = createPartAttrs(editableRecipe, 'editable')

export type Translations = NonNullable<ComponentProps<typeof Editable.Root>['translations']>
