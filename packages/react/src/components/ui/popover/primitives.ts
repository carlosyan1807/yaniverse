'use client'

import { Popover } from '@ark-ui/react/popover'
import type { ComponentProps } from 'react'

import { popoverRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext, withTranslations } from '#/components/shared/index.ts'

import { popoverTranslations } from './translations.ts'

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
} from '@ark-ui/react/popover'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(popoverRecipe)

export { usePartProps, useStyleContext }

/**
 * 由外部 root 状态驱动。
 *
 * @element none
 */
export const RootProvider = withRootProvider(Popover.RootProvider)
/**
 * 提供受控状态与上下文。
 *
 * @element none
 */
export const Root = withTranslations(withProvider(Popover.Root, 'root'), 'popover', popoverTranslations)
/** @element div */
export const Anchor = withContext(Popover.Anchor, 'anchor')
/** @element div */
export const Arrow = withContext(Popover.Arrow, 'arrow')
/** @element div */
export const ArrowTip = withContext(Popover.ArrowTip, 'arrowTip')
/** @element button */
export const CloseTrigger = withContext(Popover.CloseTrigger, 'closeTrigger')
export const Content = withContext(Popover.Content, 'content')
/** @element div */
export const Description = withContext(Popover.Description, 'description')
/** @element div */
export const Indicator = withContext(Popover.Indicator, 'indicator')
export const Positioner = withContext(Popover.Positioner, 'positioner')
/** @element h2 */
export const Title = withContext(Popover.Title, 'title')
/** @element button */
export const Trigger = withContext(Popover.Trigger, 'trigger')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface AnchorProps extends ComponentProps<typeof Anchor> {}
export interface ArrowProps extends ComponentProps<typeof Arrow> {}
export interface ArrowTipProps extends ComponentProps<typeof ArrowTip> {}
export interface CloseTriggerProps extends ComponentProps<typeof CloseTrigger> {}
export interface ContentProps extends ComponentProps<typeof Content> {}
export interface DescriptionProps extends ComponentProps<typeof Description> {}
export interface IndicatorProps extends ComponentProps<typeof Indicator> {}
export interface PositionerProps extends ComponentProps<typeof Positioner> {}
export interface TitleProps extends ComponentProps<typeof Title> {}
export interface TriggerProps extends ComponentProps<typeof Trigger> {}

export const partAttrs = createPartAttrs(popoverRecipe, 'popover')

export interface Translations extends NonNullable<ComponentProps<typeof Popover.Root>['translations']> {}
