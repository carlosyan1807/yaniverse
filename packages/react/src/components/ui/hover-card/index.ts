import { HoverCardContent } from './hover-card-content.tsx'
import { Arrow, ArrowTip, HoverCardContext, Root, RootProvider, Trigger } from './primitives.ts'

export {
  HoverCardContext,
  type HoverCardContextProps,
  type HoverCardFocusOutsideEvent,
  type HoverCardInteractOutsideEvent,
  type HoverCardOpenChangeDetails,
  type HoverCardPointerDownOutsideEvent,
  type HoverCardTriggerValueChangeDetails,
  type UseHoverCardContext,
  type UseHoverCardProps,
  type UseHoverCardReturn,
  useHoverCard,
  useHoverCardContext,
} from './primitives.ts'

export const HoverCard = Object.assign(
  Root,
  {
    Root,
    RootProvider,
    Arrow,
    ArrowTip,
    Content: HoverCardContent,
    Trigger,
    Context: HoverCardContext,
  },
  { displayName: 'HoverCard' },
)

export { HoverCardContent, type HoverCardContentProps } from './hover-card-content.tsx'
export {
  Arrow as HoverCardArrow,
  type ArrowProps as HoverCardArrowProps,
  ArrowTip as HoverCardArrowTip,
  type ArrowTipProps as HoverCardArrowTipProps,
  Root as HoverCardRoot,
  type RootProps as HoverCardRootProps,
  type RootProps as HoverCardProps,
  RootProvider as HoverCardRootProvider,
  type RootProviderProps as HoverCardRootProviderProps,
  Trigger as HoverCardTrigger,
  type TriggerProps as HoverCardTriggerProps,
} from './primitives.ts'
