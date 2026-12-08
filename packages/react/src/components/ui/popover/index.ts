import { PopoverContent } from './popover-content.tsx'
import {
  Anchor,
  Arrow,
  ArrowTip,
  CloseTrigger,
  Description,
  Indicator,
  PopoverContext,
  Root,
  RootProvider,
  Title,
  Trigger,
} from './primitives.ts'

export {
  PopoverContext,
  type PopoverContextProps,
  type PopoverFocusOutsideEvent,
  type PopoverInteractOutsideEvent,
  type PopoverOpenChangeDetails,
  type PopoverPointerDownOutsideEvent,
  type PopoverTriggerValueChangeDetails,
  type UsePopoverContext,
  type UsePopoverProps,
  type UsePopoverReturn,
  usePopover,
  usePopoverContext,
} from './primitives.ts'

export const Popover = Object.assign(
  Root,
  {
    Root,
    RootProvider,
    Anchor,
    Arrow,
    ArrowTip,
    CloseTrigger,
    Content: PopoverContent,
    Description,
    Indicator,
    Title,
    Trigger,
    Context: PopoverContext,
  },
  { displayName: 'Popover' },
)

export { PopoverContent, type PopoverContentProps } from './popover-content.tsx'
export {
  Anchor as PopoverAnchor,
  type AnchorProps as PopoverAnchorProps,
  Arrow as PopoverArrow,
  type ArrowProps as PopoverArrowProps,
  ArrowTip as PopoverArrowTip,
  type ArrowTipProps as PopoverArrowTipProps,
  CloseTrigger as PopoverCloseTrigger,
  type CloseTriggerProps as PopoverCloseTriggerProps,
  Description as PopoverDescription,
  type DescriptionProps as PopoverDescriptionProps,
  Indicator as PopoverIndicator,
  type IndicatorProps as PopoverIndicatorProps,
  Root as PopoverRoot,
  type RootProps as PopoverRootProps,
  type RootProps as PopoverProps,
  RootProvider as PopoverRootProvider,
  type RootProviderProps as PopoverRootProviderProps,
  Title as PopoverTitle,
  type TitleProps as PopoverTitleProps,
  Trigger as PopoverTrigger,
  type TriggerProps as PopoverTriggerProps,
} from './primitives.ts'
export { type PopoverTranslations } from './translations.ts'
