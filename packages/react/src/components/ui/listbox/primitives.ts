'use client'

import type { ListboxRootComponentProps, ListboxRootProviderProps } from '@ark-ui/react/listbox'
import { Listbox } from '@ark-ui/react/listbox'
import type { ComponentProps, JSX } from 'react'

import type { ListboxParts, ListboxVariantProps } from '@yaniverse/design/recipes'
import { listboxRecipe } from '@yaniverse/design/recipes'

import type { WithPartChannels } from '#/components/shared/index.ts'
import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

import type { CollectionItem } from '../../collection/index.ts'

export {
  ListboxContext,
  type ListboxContextProps,
  type ListboxHighlightChangeDetails,
  ListboxItemContext,
  type ListboxItemContextProps,
  type ListboxScrollToIndexDetails,
  type ListboxSelectionDetails,
  type ListboxSelectionMode,
  type ListboxValueChangeDetails,
  type UseListboxContext,
  type UseListboxItemContext,
  type UseListboxProps,
  type UseListboxReturn,
  useListbox,
  useListboxContext,
  useListboxItemContext,
} from '@ark-ui/react/listbox'

export {
  type CollectionItem,
  createListCollection,
  type ListCollection,
} from '../../collection/index.ts'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(listboxRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(Listbox.RootProvider, { styledPart: 'root' }) as <
  T extends CollectionItem = CollectionItem,
>(
  props: RootProviderProps<T>,
) => JSX.Element
/** @element div */
export const Root = withProvider(Listbox.Root, 'root') as <T extends CollectionItem = CollectionItem>(
  props: RootProps<T>,
) => JSX.Element
/** @element div */
export const Content = withContext(Listbox.Content, 'content')
/** @element div */
export const Empty = withContext(Listbox.Empty, 'empty')
/** @element input */
export const Input = withContext(Listbox.Input, 'input', ['size'] as const)
export const Item = withContext(Listbox.Item, 'item')
/** @element div */
export const ItemGroup = withContext(Listbox.ItemGroup, 'itemGroup')
/** @element div */
export const ItemGroupLabel = withContext(Listbox.ItemGroupLabel, 'itemGroupLabel')
/** @element div */
export const ItemIndicator = withContext(Listbox.ItemIndicator, 'itemIndicator')
/** @element span */
export const ItemText = withContext(Listbox.ItemText, 'itemText')
/** @element span */
export const Label = withContext(Listbox.Label, 'label')
/** @element span */
export const ValueText = withContext(Listbox.ValueText, 'valueText')

export interface RootProviderProps<T extends CollectionItem = CollectionItem>
  extends ListboxRootProviderProps<T>,
    ListboxVariantProps,
    WithPartChannels<ListboxParts> {}
export interface RootProps<T extends CollectionItem = CollectionItem>
  extends ListboxRootComponentProps<T>,
    ListboxVariantProps,
    WithPartChannels<ListboxParts> {}
export interface ContentProps extends ComponentProps<typeof Content> {}
export interface EmptyProps extends ComponentProps<typeof Empty> {}
export interface InputProps extends ComponentProps<typeof Input> {}
export interface ItemProps extends ComponentProps<typeof Item> {}
export interface ItemGroupProps extends ComponentProps<typeof ItemGroup> {}
export interface ItemGroupLabelProps extends ComponentProps<typeof ItemGroupLabel> {}
export interface ItemIndicatorProps extends ComponentProps<typeof ItemIndicator> {}
export interface ItemTextProps extends ComponentProps<typeof ItemText> {}
export interface LabelProps extends ComponentProps<typeof Label> {}
export interface ValueTextProps extends ComponentProps<typeof ValueText> {}

export const partAttrs = createPartAttrs(listboxRecipe, 'listbox')
