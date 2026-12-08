'use client'

import { Tabs } from '@ark-ui/react/tabs'
import type { ComponentProps } from 'react'

import { tabsRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext, withTranslations } from '#/components/shared/index.ts'

import { tabsTranslations } from './translations.ts'

export {
  TabsContext,
  type TabsContextProps,
  type TabsFocusChangeDetails,
  type TabsValueChangeDetails,
  type UseTabsContext,
  type UseTabsProps,
  type UseTabsReturn,
  useTabs,
  useTabsContext,
} from '@ark-ui/react/tabs'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(tabsRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(Tabs.RootProvider, { styledPart: 'root' })
/** @element div */
export const Root = withTranslations(withProvider(Tabs.Root, 'root'), 'tabs', tabsTranslations)
/** @element div */
export const Content = withContext(Tabs.Content, 'content')
/** @element div */
export const Indicator = withContext(Tabs.Indicator, 'indicator')
export const List = withContext(Tabs.List, 'list')
/** @element button */
export const Trigger = withContext(Tabs.Trigger, 'trigger')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface ContentProps extends ComponentProps<typeof Content> {}
export interface IndicatorProps extends ComponentProps<typeof Indicator> {}
export interface ListProps extends ComponentProps<typeof List> {}
export interface TriggerProps extends ComponentProps<typeof Trigger> {}

export const partAttrs = createPartAttrs(tabsRecipe, 'tabs')

export interface Translations extends NonNullable<ComponentProps<typeof Tabs.Root>['translations']> {}
