'use client'

import { ark } from '@ark-ui/react/factory'
import { Menu } from '@ark-ui/react/menu'
import type { ComponentProps } from 'react'

import { menuRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

export {
  MenuContext,
  type MenuContextProps,
  type MenuFocusOutsideEvent,
  type MenuHighlightChangeDetails,
  type MenuInteractOutsideEvent,
  MenuItemContext,
  type MenuItemContextProps,
  type MenuOpenChangeDetails,
  type MenuPointerDownOutsideEvent,
  type MenuSelectionDetails,
  type MenuTriggerValueChangeDetails,
  type MenuValueChangeDetails,
  type UseMenuContext,
  type UseMenuItemContext,
  type UseMenuProps,
  type UseMenuReturn,
  useMenu,
  useMenuContext,
  useMenuItemContext,
} from '@ark-ui/react/menu'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(menuRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(Menu.RootProvider)
export const Root = withProvider(Menu.Root, 'root')
/** @element div */
export const Arrow = withContext(Menu.Arrow, 'arrow')
/** @element div */
export const ArrowTip = withContext(Menu.ArrowTip, 'arrowTip')
export const CheckboxItem = withContext(Menu.CheckboxItem, 'checkboxItem')
export const Content = withContext(Menu.Content, 'content')
/** @element button */
export const ContextTrigger = withContext(Menu.ContextTrigger, 'contextTrigger')
export const Indicator = withContext(Menu.Indicator, 'indicator')
export const Item = withContext(Menu.Item, 'item')
/** @element div */
export const ItemGroup = withContext(Menu.ItemGroup, 'itemGroup')
/** @element div */
export const ItemGroupLabel = withContext(Menu.ItemGroupLabel, 'itemGroupLabel')
/** @element div */
export const ItemIndicator = withContext(Menu.ItemIndicator, 'itemIndicator')
/** @element div */
export const ItemText = withContext(Menu.ItemText, 'itemText')
export const Positioner = withContext(Menu.Positioner, 'positioner')
export const RadioItem = withContext(Menu.RadioItem, 'radioItem')
/** @element div */
export const RadioItemGroup = withContext(Menu.RadioItemGroup, 'radioItemGroup')
/** @element hr */
export const Separator = withContext(Menu.Separator, 'separator')
/** @element button */
export const Trigger = withContext(Menu.Trigger, 'trigger')
export const TriggerItem = withContext(Menu.TriggerItem, 'triggerItem')
export const TriggerItemIndicator = withContext(ark.span, 'triggerItemIndicator')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface ArrowProps extends ComponentProps<typeof Arrow> {}
export interface ArrowTipProps extends ComponentProps<typeof ArrowTip> {}
export interface CheckboxItemProps extends ComponentProps<typeof CheckboxItem> {}
export interface ContentProps extends ComponentProps<typeof Content> {}
export interface ContextTriggerProps extends ComponentProps<typeof ContextTrigger> {}
export interface IndicatorProps extends ComponentProps<typeof Indicator> {}
export interface ItemProps extends ComponentProps<typeof Item> {}
export interface ItemGroupProps extends ComponentProps<typeof ItemGroup> {}
export interface ItemGroupLabelProps extends ComponentProps<typeof ItemGroupLabel> {}
export interface ItemIndicatorProps extends ComponentProps<typeof ItemIndicator> {}
export interface ItemTextProps extends ComponentProps<typeof ItemText> {}
export interface PositionerProps extends ComponentProps<typeof Positioner> {}
export interface RadioItemProps extends ComponentProps<typeof RadioItem> {}
export interface RadioItemGroupProps extends ComponentProps<typeof RadioItemGroup> {}
export interface SeparatorProps extends ComponentProps<typeof Separator> {}
export interface TriggerProps extends ComponentProps<typeof Trigger> {}
export interface TriggerItemProps extends ComponentProps<typeof TriggerItem> {}
export interface TriggerItemIndicatorProps extends ComponentProps<typeof TriggerItemIndicator> {}

export const partAttrs = createPartAttrs(menuRecipe, 'menu')
