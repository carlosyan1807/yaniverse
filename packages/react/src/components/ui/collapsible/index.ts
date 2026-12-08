import { CollapsibleContext, Content, Indicator, Root, RootProvider, Trigger } from './primitives.ts'

export {
  CollapsibleContext,
  type CollapsibleContextProps,
  type CollapsibleOpenChangeDetails,
  type UseCollapsibleContext,
  type UseCollapsibleProps,
  type UseCollapsibleReturn,
  useCollapsible,
  useCollapsibleContext,
} from './primitives.ts'

export const Collapsible = Object.assign(
  Root,
  {
    Root,
    RootProvider,
    Content,
    Indicator,
    Trigger,
    Context: CollapsibleContext,
  },
  { displayName: 'Collapsible' },
)

export {
  Content as CollapsibleContent,
  type ContentProps as CollapsibleContentProps,
  Indicator as CollapsibleIndicator,
  type IndicatorProps as CollapsibleIndicatorProps,
  Root as CollapsibleRoot,
  type RootProps as CollapsibleRootProps,
  type RootProps as CollapsibleProps,
  RootProvider as CollapsibleRootProvider,
  type RootProviderProps as CollapsibleRootProviderProps,
  Trigger as CollapsibleTrigger,
  type TriggerProps as CollapsibleTriggerProps,
} from './primitives.ts'
