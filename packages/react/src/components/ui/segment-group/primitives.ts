'use client'

import { ark } from '@ark-ui/react/factory'
import { SegmentGroup } from '@ark-ui/react/segment-group'
import type { ComponentProps } from 'react'

import { segmentGroupRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

export {
  SegmentGroupContext,
  type SegmentGroupContextProps,
  SegmentGroupItemContext,
  type SegmentGroupItemContextProps,
  SegmentGroupItemHiddenInput as ItemHiddenInput,
  type SegmentGroupItemHiddenInputBaseProps,
  type SegmentGroupItemHiddenInputProps as ItemHiddenInputProps,
  type SegmentGroupValueChangeDetails,
  type UseSegmentGroupContext,
  type UseSegmentGroupItemContext,
  type UseSegmentGroupProps,
  type UseSegmentGroupReturn,
  useSegmentGroup,
  useSegmentGroupContext,
  useSegmentGroupItemContext,
} from '@ark-ui/react/segment-group'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } =
  createStyleContext(segmentGroupRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(SegmentGroup.RootProvider, { styledPart: 'root' })
export const Root = withProvider(SegmentGroup.Root, 'root')
/** @element div */
export const Indicator = withContext(SegmentGroup.Indicator, 'indicator')
export const Item = withContext(SegmentGroup.Item, 'item')
export const ItemControl = withContext(SegmentGroup.ItemControl, 'itemControl')
/** @element span */
export const ItemText = withContext(SegmentGroup.ItemText, 'itemText')
/** @element span */
export const Label = withContext(SegmentGroup.Label, 'label')
export const List = withContext(ark.div, 'list')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface IndicatorProps extends ComponentProps<typeof Indicator> {}
export interface ItemProps extends ComponentProps<typeof Item> {}
export interface ItemControlProps extends ComponentProps<typeof ItemControl> {}
export interface ItemTextProps extends ComponentProps<typeof ItemText> {}
export interface LabelProps extends ComponentProps<typeof Label> {}
export interface ListProps extends ComponentProps<typeof List> {}

export const partAttrs = createPartAttrs(segmentGroupRecipe, 'segment-group')
