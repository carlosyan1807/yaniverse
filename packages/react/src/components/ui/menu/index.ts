import { MenuCheckboxItem } from './menu-checkbox-item.tsx'
import { MenuContent } from './menu-content.tsx'
import { MenuIndicator } from './menu-indicator.tsx'
import { MenuItem } from './menu-item.tsx'
import { MenuRadioItem } from './menu-radio-item.tsx'
import { MenuRoot } from './menu-root.tsx'
import { MenuTriggerItem } from './menu-trigger-item.tsx'
import {
  Arrow,
  ArrowTip,
  ContextTrigger,
  ItemGroup,
  ItemGroupLabel,
  ItemIndicator,
  ItemText,
  MenuContext,
  MenuItemContext,
  RadioItemGroup,
  RootProvider,
  Separator,
  Trigger,
} from './primitives.ts'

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
} from './primitives.ts'

export const Menu = Object.assign(
  MenuRoot,
  {
    Root: MenuRoot,
    RootProvider,
    Arrow,
    ArrowTip,
    CheckboxItem: MenuCheckboxItem,
    Content: MenuContent,
    ContextTrigger,
    Indicator: MenuIndicator,
    Item: MenuItem,
    ItemGroup,
    ItemGroupLabel,
    ItemIndicator,
    ItemText,
    RadioItem: MenuRadioItem,
    RadioItemGroup,
    Separator,
    Trigger,
    TriggerItem: MenuTriggerItem,
    Context: MenuContext,
    ItemContext: MenuItemContext,
  },
  { displayName: 'Menu' },
)

export { MenuCheckboxItem, type MenuCheckboxItemProps } from './menu-checkbox-item.tsx'
export { MenuContent, type MenuContentProps } from './menu-content.tsx'
export { MenuIndicator, type MenuIndicatorProps } from './menu-indicator.tsx'
export { MenuItem, type MenuItemProps } from './menu-item.tsx'
export { MenuRadioItem, type MenuRadioItemProps } from './menu-radio-item.tsx'
export { MenuRoot, type MenuRootProps, type MenuRootProps as MenuProps } from './menu-root.tsx'
export { MenuTriggerItem, type MenuTriggerItemProps } from './menu-trigger-item.tsx'
export {
  Arrow as MenuArrow,
  type ArrowProps as MenuArrowProps,
  ArrowTip as MenuArrowTip,
  type ArrowTipProps as MenuArrowTipProps,
  ContextTrigger as MenuContextTrigger,
  type ContextTriggerProps as MenuContextTriggerProps,
  ItemGroup as MenuItemGroup,
  ItemGroupLabel as MenuItemGroupLabel,
  type ItemGroupLabelProps as MenuItemGroupLabelProps,
  type ItemGroupProps as MenuItemGroupProps,
  ItemIndicator as MenuItemIndicator,
  type ItemIndicatorProps as MenuItemIndicatorProps,
  ItemText as MenuItemText,
  type ItemTextProps as MenuItemTextProps,
  RadioItemGroup as MenuRadioItemGroup,
  type RadioItemGroupProps as MenuRadioItemGroupProps,
  RootProvider as MenuRootProvider,
  type RootProviderProps as MenuRootProviderProps,
  Separator as MenuSeparator,
  type SeparatorProps as MenuSeparatorProps,
  Trigger as MenuTrigger,
  type TriggerProps as MenuTriggerProps,
} from './primitives.ts'
