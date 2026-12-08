'use client'

import { Tour } from '@ark-ui/react/tour'
import type { ComponentProps } from 'react'

import { tourRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

export {
  TourContext,
  type TourContextProps,
  type TourElementIds,
  type TourFocusOutsideEvent,
  type TourInteractOutsideEvent,
  type TourPoint,
  type TourPointerDownOutsideEvent,
  type TourProgressTextDetails,
  type TourScrollToTargetDetails,
  type TourStatusChangeDetails,
  type TourStepAction,
  type TourStepActionFn,
  type TourStepActionMap,
  type TourStepActionType,
  type TourStepBaseDetails,
  type TourStepChangeDetails,
  type TourStepDetails,
  type TourStepEffectArgs,
  type TourStepEffectCleanup,
  type TourStepPlacement,
  type TourStepStatus,
  type TourStepsChangeDetails,
  type TourStepType,
  type UseTourContext,
  type UseTourProps,
  type UseTourReturn,
  useTour,
  useTourContext,
  type WaitOptions,
  waitForElement,
  waitForElementValue,
  waitForPromise,
} from '@ark-ui/react/tour'

const { withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(tourRecipe)

export { usePartProps, useStyleContext }

export const Root = withProvider(Tour.Root, 'root')
/** @element button */
export const ActionTrigger = withContext(Tour.ActionTrigger, 'actionTrigger')
/** @element none */
export const Actions = withContext(Tour.Actions, 'actions')
/** @element div */
export const Arrow = withContext(Tour.Arrow, 'arrow')
/** @element div */
export const ArrowTip = withContext(Tour.ArrowTip, 'arrowTip')
export const Backdrop = withContext(Tour.Backdrop, 'backdrop')
/** @element button */
export const CloseTrigger = withContext(Tour.CloseTrigger, 'closeTrigger')
export const Content = withContext(Tour.Content, 'content')
/** @element div */
export const Control = withContext(Tour.Control, 'control')
/** @element div */
export const Description = withContext(Tour.Description, 'description')
export const Positioner = withContext(Tour.Positioner, 'positioner')
/** @element div */
export const ProgressText = withContext(Tour.ProgressText, 'progressText')
export const Spotlight = withContext(Tour.Spotlight, 'spotlight')
/** @element h2 */
export const Title = withContext(Tour.Title, 'title')

export interface RootProps extends ComponentProps<typeof Root> {}
export interface ActionTriggerProps extends ComponentProps<typeof ActionTrigger> {}
export interface ActionsProps extends ComponentProps<typeof Actions> {}
export interface ArrowProps extends ComponentProps<typeof Arrow> {}
export interface ArrowTipProps extends ComponentProps<typeof ArrowTip> {}
export interface BackdropProps extends ComponentProps<typeof Backdrop> {}
export interface CloseTriggerProps extends ComponentProps<typeof CloseTrigger> {}
export interface ContentProps extends ComponentProps<typeof Content> {}
export interface ControlProps extends ComponentProps<typeof Control> {}
export interface DescriptionProps extends ComponentProps<typeof Description> {}
export interface PositionerProps extends ComponentProps<typeof Positioner> {}
export interface ProgressTextProps extends ComponentProps<typeof ProgressText> {}
export interface SpotlightProps extends ComponentProps<typeof Spotlight> {}
export interface TitleProps extends ComponentProps<typeof Title> {}

export const partAttrs = createPartAttrs(tourRecipe, 'tour')
