import { Content, Indicator, Root, RootProvider, TabsContext, Trigger } from './primitives.ts'
import { TabsList } from './tabs-list.tsx'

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
} from './primitives.ts'

export const Tabs = Object.assign(
  Root,
  {
    Root,
    RootProvider,
    Content,
    Indicator,
    List: TabsList,
    Trigger,
    Context: TabsContext,
  },
  { displayName: 'Tabs' },
)

export {
  Content as TabsContent,
  type ContentProps as TabsContentProps,
  Indicator as TabsIndicator,
  type IndicatorProps as TabsIndicatorProps,
  Root as TabsRoot,
  type RootProps as TabsRootProps,
  type RootProps as TabsProps,
  RootProvider as TabsRootProvider,
  type RootProviderProps as TabsRootProviderProps,
  Trigger as TabsTrigger,
  type TriggerProps as TabsTriggerProps,
} from './primitives.ts'
export { TabsList, type TabsListProps } from './tabs-list.tsx'
export { type TabsTranslations } from './translations.ts'
