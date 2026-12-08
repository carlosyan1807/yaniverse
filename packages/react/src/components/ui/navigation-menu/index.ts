import { NavigationMenuRoot } from './navigation-menu-root.tsx'
import {
  Arrow,
  Content,
  Indicator,
  Item,
  ItemIndicator,
  Link,
  List,
  NavigationMenuContext,
  RootProvider,
  Trigger,
} from './primitives.ts'

export {
  NavigationMenuContext,
  type NavigationMenuContextProps,
  type NavigationMenuValueChangeDetails,
  type UseNavigationMenuContext,
  type UseNavigationMenuProps,
  type UseNavigationMenuReturn,
  useNavigationMenu,
  useNavigationMenuContext,
} from './primitives.ts'

export const NavigationMenu = Object.assign(
  NavigationMenuRoot,
  {
    Root: NavigationMenuRoot,
    RootProvider,
    Arrow,
    Content,
    Indicator,
    Item,
    ItemIndicator,
    Link,
    List,
    Trigger,
    Context: NavigationMenuContext,
  },
  { displayName: 'NavigationMenu' },
)

export {
  NavigationMenuRoot,
  type NavigationMenuRootProps,
  type NavigationMenuRootProps as NavigationMenuProps,
} from './navigation-menu-root.tsx'
export {
  Arrow as NavigationMenuArrow,
  type ArrowProps as NavigationMenuArrowProps,
  Content as NavigationMenuContent,
  type ContentProps as NavigationMenuContentProps,
  Indicator as NavigationMenuIndicator,
  type IndicatorProps as NavigationMenuIndicatorProps,
  Item as NavigationMenuItem,
  ItemIndicator as NavigationMenuItemIndicator,
  type ItemIndicatorProps as NavigationMenuItemIndicatorProps,
  type ItemProps as NavigationMenuItemProps,
  Link as NavigationMenuLink,
  type LinkProps as NavigationMenuLinkProps,
  List as NavigationMenuList,
  type ListProps as NavigationMenuListProps,
  RootProvider as NavigationMenuRootProvider,
  type RootProviderProps as NavigationMenuRootProviderProps,
  Trigger as NavigationMenuTrigger,
  type TriggerProps as NavigationMenuTriggerProps,
} from './primitives.ts'
export { type NavigationMenuTranslations } from './translations.ts'
