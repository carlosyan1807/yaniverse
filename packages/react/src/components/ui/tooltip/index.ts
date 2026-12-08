import { Arrow, ArrowTip, RootProvider, TooltipContext } from './primitives.ts'
import { Tooltip as TooltipTarget } from './tooltip.tsx'
import { TooltipContent } from './tooltip-content.tsx'
import { TooltipRoot } from './tooltip-root.tsx'
import { TooltipTrigger } from './tooltip-trigger.tsx'

export {
  TooltipContext,
  type TooltipContextProps,
  type TooltipOpenChangeDetails,
  type TooltipTriggerValueChangeDetails,
  type UseTooltipContext,
  type UseTooltipProps,
  type UseTooltipReturn,
  useTooltip,
  useTooltipContext,
} from './primitives.ts'

export const Tooltip = Object.assign(
  TooltipTarget,
  {
    Root: TooltipRoot,
    RootProvider,
    Arrow,
    ArrowTip,
    Content: TooltipContent,
    Trigger: TooltipTrigger,
    Context: TooltipContext,
  },
  { displayName: 'Tooltip' },
)

export {
  Arrow as TooltipArrow,
  type ArrowProps as TooltipArrowProps,
  ArrowTip as TooltipArrowTip,
  type ArrowTipProps as TooltipArrowTipProps,
  RootProvider as TooltipRootProvider,
  type RootProviderProps as TooltipRootProviderProps,
} from './primitives.ts'
export { type TooltipProps } from './tooltip.tsx'
export { TooltipContent, type TooltipContentProps } from './tooltip-content.tsx'
export { TooltipRoot, type TooltipRootProps } from './tooltip-root.tsx'
export { TooltipTrigger, type TooltipTriggerProps } from './tooltip-trigger.tsx'
