'use client'

import { ark } from '@ark-ui/react/factory'
import { Tooltip } from '@ark-ui/react/tooltip'
import type { ComponentProps } from 'react'

import { tooltipRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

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
} from '@ark-ui/react/tooltip'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(tooltipRecipe)

export { usePartProps, useStyleContext }

/**
 * 由外部 root 状态驱动。
 *
 * @element none
 */
export const RootProvider = withRootProvider(Tooltip.RootProvider)
export const Root = withProvider(Tooltip.Root, 'root')
/** @element div */
export const Arrow = withContext(Tooltip.Arrow, 'arrow')
/** @element div */
export const ArrowTip = withContext(Tooltip.ArrowTip, 'arrowTip')
export const Content = withContext(Tooltip.Content, 'content')
export const Positioner = withContext(Tooltip.Positioner, 'positioner')
export const Trigger = withContext(Tooltip.Trigger, 'trigger')
export const TriggerWrapper = withContext(ark.span, 'triggerWrapper')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface ArrowProps extends ComponentProps<typeof Arrow> {}
export interface ArrowTipProps extends ComponentProps<typeof ArrowTip> {}
export interface ContentProps extends ComponentProps<typeof Content> {}
export interface PositionerProps extends ComponentProps<typeof Positioner> {}
export interface TriggerProps extends ComponentProps<typeof Trigger> {}
export interface TriggerWrapperProps extends ComponentProps<typeof TriggerWrapper> {}

export const partAttrs = createPartAttrs(tooltipRecipe, 'tooltip')
