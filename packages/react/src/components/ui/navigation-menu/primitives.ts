'use client'

import { NavigationMenu } from '@ark-ui/react/navigation-menu'
import type { ComponentProps } from 'react'

import { navigationMenuRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext, withTranslations } from '#/components/shared/index.ts'

import { navigationMenuTranslations } from './translations.ts'

export {
  NavigationMenuContext,
  type NavigationMenuContextProps,
  type NavigationMenuValueChangeDetails,
  type UseNavigationMenuContext,
  type UseNavigationMenuProps,
  type UseNavigationMenuReturn,
  useNavigationMenu,
  useNavigationMenuContext,
} from '@ark-ui/react/navigation-menu'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } =
  createStyleContext(navigationMenuRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(NavigationMenu.RootProvider, { styledPart: 'root' })
export const Root = withTranslations(
  withProvider(NavigationMenu.Root, 'root'),
  'navigationMenu',
  navigationMenuTranslations,
)
/** @element div */
export const Arrow = withContext(NavigationMenu.Arrow, 'arrow')
/** @element div */
export const Content = withContext(NavigationMenu.Content, 'content')
/** @element div */
export const Indicator = withContext(NavigationMenu.Indicator, 'indicator')
/** @element div */
export const Item = withContext(NavigationMenu.Item, 'item')
/** @element div */
export const ItemIndicator = withContext(NavigationMenu.ItemIndicator, 'itemIndicator')
/** @element a */
export const Link = withContext(NavigationMenu.Link, 'link')
/** @element div */
export const List = withContext(NavigationMenu.List, 'list')
/** @element button */
export const Trigger = withContext(NavigationMenu.Trigger, 'trigger')
export const Viewport = withContext(NavigationMenu.Viewport, 'viewport')
export const ViewportPositioner = withContext(NavigationMenu.ViewportPositioner, 'viewportPositioner')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface ArrowProps extends ComponentProps<typeof Arrow> {}
export interface ContentProps extends ComponentProps<typeof Content> {}
export interface IndicatorProps extends ComponentProps<typeof Indicator> {}
export interface ItemProps extends ComponentProps<typeof Item> {}
export interface ItemIndicatorProps extends ComponentProps<typeof ItemIndicator> {}
export interface LinkProps extends ComponentProps<typeof Link> {}
export interface ListProps extends ComponentProps<typeof List> {}
export interface TriggerProps extends ComponentProps<typeof Trigger> {}
export interface ViewportProps extends ComponentProps<typeof Viewport> {}
export interface ViewportPositionerProps extends ComponentProps<typeof ViewportPositioner> {}

export const partAttrs = createPartAttrs(navigationMenuRecipe, 'navigation-menu')

export type Translations = NonNullable<ComponentProps<typeof NavigationMenu.Root>['translations']>
