'use client'

import type { ComboboxRootComponentProps, ComboboxRootProviderProps } from '@ark-ui/react/combobox'
import { Combobox } from '@ark-ui/react/combobox'
import { ark } from '@ark-ui/react/factory'
import type { ComponentProps, JSX } from 'react'

import type { ComboboxParts, ComboboxVariantProps } from '@yaniverse/design/recipes'
import { comboboxRecipe } from '@yaniverse/design/recipes'

import type { WithPartChannels } from '#/components/shared/index.ts'
import { createPartAttrs, createStyleContext, withTranslations } from '#/components/shared/index.ts'

import type { CollectionItem } from '../../collection/index.ts'
import { comboboxTranslations } from './translations.ts'

export {
  ComboboxContext,
  type ComboboxContextProps,
  type ComboboxFocusOutsideEvent,
  type ComboboxHighlightChangeDetails,
  type ComboboxInputValueChangeDetails,
  type ComboboxInteractOutsideEvent,
  ComboboxItemContext,
  type ComboboxItemContextProps,
  type ComboboxOpenChangeDetails,
  type ComboboxPointerDownOutsideEvent,
  type ComboboxSelectionDetails,
  type ComboboxValueChangeDetails,
  type UseComboboxContext,
  type UseComboboxItemContext,
  type UseComboboxProps,
  type UseComboboxReturn,
  useCombobox,
  useComboboxContext,
  useComboboxItemContext,
} from '@ark-ui/react/combobox'

export {
  type CollectionItem,
  createListCollection,
  type ListCollection,
  type UseListCollectionProps,
  useListCollection,
} from '../../collection/index.ts'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } =
  createStyleContext(comboboxRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(Combobox.RootProvider, { styledPart: 'root' }) as <
  T extends CollectionItem = CollectionItem,
>(
  props: RootProviderProps<T>,
) => JSX.Element
/** @element div */
export const Root = withTranslations(withProvider(Combobox.Root, 'root'), 'combobox', comboboxTranslations) as <
  T extends CollectionItem = CollectionItem,
>(
  props: RootProps<T>,
) => JSX.Element
export const ClearTrigger = withContext(Combobox.ClearTrigger, 'clearTrigger')
export const Content = withContext(Combobox.Content, 'content')
/** @element div */
export const Control = withContext(Combobox.Control, 'control')
/** @element div */
export const Empty = withContext(Combobox.Empty, 'empty')
/** @element input */
export const Input = withContext(Combobox.Input, 'input', ['size'] as const)
export const Item = withContext(Combobox.Item, 'item')
/** @element div */
export const ItemGroup = withContext(Combobox.ItemGroup, 'itemGroup')
/** @element div */
export const ItemGroupLabel = withContext(Combobox.ItemGroupLabel, 'itemGroupLabel')
/** @element div */
export const ItemIndicator = withContext(Combobox.ItemIndicator, 'itemIndicator')
/** @element span */
export const ItemText = withContext(Combobox.ItemText, 'itemText')
/** @element label */
export const Label = withContext(Combobox.Label, 'label')
/** @element div */
export const List = withContext(Combobox.List, 'list')
export const Positioner = withContext(Combobox.Positioner, 'positioner')
export const Trigger = withContext(Combobox.Trigger, 'trigger')
export const IndicatorGroup = withContext(ark.div, 'indicatorGroup')
export const Leading = withContext(ark.div, 'leading')
export const Trailing = withContext(ark.div, 'trailing')

export interface RootProviderProps<T extends CollectionItem = CollectionItem>
  extends ComboboxRootProviderProps<T>,
    ComboboxVariantProps,
    WithPartChannels<ComboboxParts> {}
export interface RootProps<T extends CollectionItem = CollectionItem>
  extends ComboboxRootComponentProps<T>,
    ComboboxVariantProps,
    WithPartChannels<ComboboxParts> {}
export interface ClearTriggerProps extends ComponentProps<typeof ClearTrigger> {}
export interface ContentProps extends ComponentProps<typeof Content> {}
export interface ControlProps extends ComponentProps<typeof Control> {}
export interface EmptyProps extends ComponentProps<typeof Empty> {}
export interface InputProps extends ComponentProps<typeof Input> {}
export interface ItemProps extends ComponentProps<typeof Item> {}
export interface ItemGroupProps extends ComponentProps<typeof ItemGroup> {}
export interface ItemGroupLabelProps extends ComponentProps<typeof ItemGroupLabel> {}
export interface ItemIndicatorProps extends ComponentProps<typeof ItemIndicator> {}
export interface ItemTextProps extends ComponentProps<typeof ItemText> {}
export interface LabelProps extends ComponentProps<typeof Label> {}
export interface ListProps extends ComponentProps<typeof List> {}
export interface PositionerProps extends ComponentProps<typeof Positioner> {}
export interface TriggerProps extends ComponentProps<typeof Trigger> {}
export interface IndicatorGroupProps extends ComponentProps<typeof IndicatorGroup> {}
export interface LeadingProps extends ComponentProps<typeof Leading> {}
export interface TrailingProps extends ComponentProps<typeof Trailing> {}

export const partAttrs = createPartAttrs(comboboxRecipe, 'combobox')

export interface Translations extends NonNullable<ComponentProps<typeof Combobox.Root>['translations']> {}
