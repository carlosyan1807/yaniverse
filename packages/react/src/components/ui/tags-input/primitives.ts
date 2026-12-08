'use client'

import { TagsInput } from '@ark-ui/react/tags-input'
import type { ComponentProps } from 'react'

import { tagsInputRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext, withTranslations } from '#/components/shared/index.ts'

import { tagsInputTranslations } from './translations.ts'

export {
  TagsInputContext,
  type TagsInputContextProps,
  type TagsInputFocusOutsideEvent,
  TagsInputHiddenInput as HiddenInput,
  type TagsInputHiddenInputBaseProps,
  type TagsInputHiddenInputProps as HiddenInputProps,
  type TagsInputHighlightChangeDetails,
  type TagsInputInputValueChangeDetails,
  type TagsInputInteractOutsideEvent,
  TagsInputItemContext,
  type TagsInputItemContextProps,
  type TagsInputPointerDownOutsideEvent,
  type TagsInputValidityChangeDetails,
  type TagsInputValueChangeDetails,
  type UseTagsInputContext,
  type UseTagsInputItemContext,
  type UseTagsInputProps,
  type UseTagsInputReturn,
  useTagsInput,
  useTagsInputContext,
  useTagsInputItemContext,
} from '@ark-ui/react/tags-input'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } =
  createStyleContext(tagsInputRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(TagsInput.RootProvider, { styledPart: 'root' })
export const Root = withTranslations(withProvider(TagsInput.Root, 'root'), 'tagsInput', tagsInputTranslations)
/** @element button */
export const ClearTrigger = withContext(TagsInput.ClearTrigger, 'clearTrigger')
/** @element div */
export const Control = withContext(TagsInput.Control, 'control')
/** @element input */
export const Input = withContext(TagsInput.Input, 'input')
/** @element div */
export const Item = withContext(TagsInput.Item, 'item')
/** @element button */
export const ItemDeleteTrigger = withContext(TagsInput.ItemDeleteTrigger, 'itemDeleteTrigger')
/** @element input */
export const ItemInput = withContext(TagsInput.ItemInput, 'itemInput')
/** @element div */
export const ItemPreview = withContext(TagsInput.ItemPreview, 'itemPreview')
/** @element span */
export const ItemText = withContext(TagsInput.ItemText, 'itemText')
/** @element label */
export const Label = withContext(TagsInput.Label, 'label')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface ClearTriggerProps extends ComponentProps<typeof ClearTrigger> {}
export interface ControlProps extends ComponentProps<typeof Control> {}
export interface InputProps extends ComponentProps<typeof Input> {}
export interface ItemProps extends ComponentProps<typeof Item> {}
export interface ItemDeleteTriggerProps extends ComponentProps<typeof ItemDeleteTrigger> {}
export interface ItemInputProps extends ComponentProps<typeof ItemInput> {}
export interface ItemPreviewProps extends ComponentProps<typeof ItemPreview> {}
export interface ItemTextProps extends ComponentProps<typeof ItemText> {}
export interface LabelProps extends ComponentProps<typeof Label> {}

export const partAttrs = createPartAttrs(tagsInputRecipe, 'tags-input')

export type Translations = NonNullable<ComponentProps<typeof TagsInput.Root>['translations']>
