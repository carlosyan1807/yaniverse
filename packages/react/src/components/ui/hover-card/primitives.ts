'use client'

import { HoverCard } from '@ark-ui/react/hover-card'
import type { ComponentProps } from 'react'

import { hoverCardRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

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
} from '@ark-ui/react/hover-card'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } =
  createStyleContext(hoverCardRecipe)

export { usePartProps, useStyleContext }

/**
 * 由外部 root 状态驱动。
 *
 * @element none
 */
export const RootProvider = withRootProvider(HoverCard.RootProvider)
/**
 * 提供受控状态与上下文。
 *
 * @element none
 */
export const Root = withProvider(HoverCard.Root, 'root')
/** @element div */
export const Arrow = withContext(HoverCard.Arrow, 'arrow')
/** @element div */
export const ArrowTip = withContext(HoverCard.ArrowTip, 'arrowTip')
export const Content = withContext(HoverCard.Content, 'content')
export const Positioner = withContext(HoverCard.Positioner, 'positioner')
/** @element button */
export const Trigger = withContext(HoverCard.Trigger, 'trigger')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface ArrowProps extends ComponentProps<typeof Arrow> {}
export interface ArrowTipProps extends ComponentProps<typeof ArrowTip> {}
export interface ContentProps extends ComponentProps<typeof Content> {}
export interface PositionerProps extends ComponentProps<typeof Positioner> {}
export interface TriggerProps extends ComponentProps<typeof Trigger> {}

export const partAttrs = createPartAttrs(hoverCardRecipe, 'hover-card')
