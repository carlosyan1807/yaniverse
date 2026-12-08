'use client'

import { ark } from '@ark-ui/react/factory'
import type { SelectIntlTranslations, SelectRootComponentProps, SelectRootProviderProps } from '@ark-ui/react/select'
import { Select } from '@ark-ui/react/select'
import type { ComponentProps, JSX } from 'react'

import type { SelectParts, SelectVariantProps } from '@yaniverse/design/recipes'
import { selectRecipe } from '@yaniverse/design/recipes'

import type { WithPartChannels } from '#/components/shared/index.ts'
import { createPartAttrs, createStyleContext, withTranslations } from '#/components/shared/index.ts'

import type { CollectionItem } from '../../collection/index.ts'
import { selectTranslations } from './translations.ts'

export {
  SelectContext,
  type SelectContextProps,
  type SelectFocusOutsideEvent,
  SelectHiddenSelect as HiddenSelect,
  type SelectHiddenSelectBaseProps,
  type SelectHiddenSelectProps as HiddenSelectProps,
  type SelectHighlightChangeDetails,
  type SelectInteractOutsideEvent,
  SelectItemContext,
  type SelectItemContextProps,
  type SelectOpenChangeDetails,
  type SelectPointerDownOutsideEvent,
  type SelectPositioningOptions,
  type SelectScrollToIndexDetails,
  type SelectSelectionDetails,
  type SelectValueChangeDetails,
  type UseSelectContext,
  type UseSelectItemContext,
  type UseSelectProps,
  type UseSelectReturn,
  useSelect,
  useSelectContext,
  useSelectItemContext,
} from '@ark-ui/react/select'

export {
  type CollectionItem,
  createListCollection,
  type ListCollection,
  type UseListCollectionProps,
  useListCollection,
} from '../../collection/index.ts'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(selectRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(Select.RootProvider, { styledPart: 'root' }) as <
  T extends CollectionItem = CollectionItem,
>(
  props: RootProviderProps<T>,
) => JSX.Element
export const Root = withTranslations(withProvider(Select.Root, 'root'), 'select', selectTranslations) as <
  T extends CollectionItem = CollectionItem,
>(
  props: RootProps<T>,
) => JSX.Element
export const ClearTrigger = withContext(Select.ClearTrigger, 'clearTrigger')
export const Content = withContext(Select.Content, 'content')
/** @element div */
export const Control = withContext(Select.Control, 'control')
export const Indicator = withContext(Select.Indicator, 'indicator')
export const Item = withContext(Select.Item, 'item')
/** @element div */
export const ItemGroup = withContext(Select.ItemGroup, 'itemGroup')
/** @element div */
export const ItemGroupLabel = withContext(Select.ItemGroupLabel, 'itemGroupLabel')
/** @element div */
export const ItemIndicator = withContext(Select.ItemIndicator, 'itemIndicator')
/** @element span */
export const ItemText = withContext(Select.ItemText, 'itemText')
/** @element div */
export const Label = withContext(Select.Label, 'label')
/** @element div */
export const List = withContext(Select.List, 'list')
export const Positioner = withContext(Select.Positioner, 'positioner')
/** @element button */
export const Trigger = withContext(Select.Trigger, 'trigger')
/** @element span */
export const ValueText = withContext(Select.ValueText, 'valueText')
export const Empty = withContext(ark.div, 'empty')
export const IndicatorGroup = withContext(ark.div, 'indicatorGroup')

export interface RootProviderProps<T extends CollectionItem = CollectionItem>
  extends SelectRootProviderProps<T>,
    SelectVariantProps,
    WithPartChannels<SelectParts> {}
export interface RootProps<T extends CollectionItem = CollectionItem>
  extends SelectRootComponentProps<T>,
    SelectVariantProps,
    WithPartChannels<SelectParts> {}
export interface ClearTriggerProps extends ComponentProps<typeof ClearTrigger> {}
export interface ContentProps extends ComponentProps<typeof Content> {}
export interface ControlProps extends ComponentProps<typeof Control> {}
export interface IndicatorProps extends ComponentProps<typeof Indicator> {}
export interface ItemProps extends ComponentProps<typeof Item> {}
export interface ItemGroupProps extends ComponentProps<typeof ItemGroup> {}
export interface ItemGroupLabelProps extends ComponentProps<typeof ItemGroupLabel> {}
export interface ItemIndicatorProps extends ComponentProps<typeof ItemIndicator> {}
export interface ItemTextProps extends ComponentProps<typeof ItemText> {}
export interface LabelProps extends ComponentProps<typeof Label> {}
export interface ListProps extends ComponentProps<typeof List> {}
export interface PositionerProps extends ComponentProps<typeof Positioner> {}
export interface TriggerProps extends ComponentProps<typeof Trigger> {}
export interface ValueTextProps extends ComponentProps<typeof ValueText> {}
export interface EmptyProps extends ComponentProps<typeof Empty> {}
export interface IndicatorGroupProps extends ComponentProps<typeof IndicatorGroup> {}

export const partAttrs = createPartAttrs(selectRecipe, 'select')

export interface Translations extends SelectIntlTranslations {}
