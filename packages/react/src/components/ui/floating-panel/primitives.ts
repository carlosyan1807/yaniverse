'use client'

import type { FloatingPanelIntlTranslations } from '@ark-ui/react/floating-panel'
import { FloatingPanel } from '@ark-ui/react/floating-panel'
import type { ComponentProps } from 'react'

import { floatingPanelRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext, withTranslations } from '#/components/shared/index.ts'

import { floatingPanelTranslations } from './translations.ts'

export {
  type FloatingPanelAnchorPositionDetails,
  FloatingPanelContext,
  type FloatingPanelContextProps,
  type FloatingPanelElementIds,
  type FloatingPanelOpenChangeDetails,
  type FloatingPanelPoint,
  type FloatingPanelPositionChangeDetails,
  type FloatingPanelResizeTriggerAxis,
  type FloatingPanelSize,
  type FloatingPanelSizeChangeDetails,
  type FloatingPanelStage,
  type FloatingPanelStageChangeDetails,
  type UseFloatingPanelContext,
  type UseFloatingPanelProps,
  type UseFloatingPanelReturn,
  useFloatingPanel,
  useFloatingPanelContext,
} from '@ark-ui/react/floating-panel'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } =
  createStyleContext(floatingPanelRecipe)

export { usePartProps, useStyleContext }

/**
 * 由外部 root 状态驱动。
 *
 * @element none
 */
export const RootProvider = withRootProvider(FloatingPanel.RootProvider)
/**
 * 提供受控状态与上下文。
 *
 * @element none
 */
export const Root = withTranslations(
  withProvider(FloatingPanel.Root, 'root'),
  'floatingPanel',
  floatingPanelTranslations,
)
/** @element div */
export const Body = withContext(FloatingPanel.Body, 'body')
export const CloseTrigger = withContext(FloatingPanel.CloseTrigger, 'closeTrigger')
export const Content = withContext(FloatingPanel.Content, 'content')
/** @element div */
export const Control = withContext(FloatingPanel.Control, 'control')
/** @element div */
export const DragTrigger = withContext(FloatingPanel.DragTrigger, 'dragTrigger')
/** @element div */
export const Header = withContext(FloatingPanel.Header, 'header')
export const Positioner = withContext(FloatingPanel.Positioner, 'positioner')
/** @element div */
export const ResizeTrigger = withContext(FloatingPanel.ResizeTrigger, 'resizeTrigger')
/** @element button */
export const StageTrigger = withContext(FloatingPanel.StageTrigger, 'stageTrigger')
/** @element h2 */
export const Title = withContext(FloatingPanel.Title, 'title')
/** @element button */
export const Trigger = withContext(FloatingPanel.Trigger, 'trigger')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface BodyProps extends ComponentProps<typeof Body> {}
export interface CloseTriggerProps extends ComponentProps<typeof CloseTrigger> {}
export interface ContentProps extends ComponentProps<typeof Content> {}
export interface ControlProps extends ComponentProps<typeof Control> {}
export interface DragTriggerProps extends ComponentProps<typeof DragTrigger> {}
export interface HeaderProps extends ComponentProps<typeof Header> {}
export interface PositionerProps extends ComponentProps<typeof Positioner> {}
export interface ResizeTriggerProps extends ComponentProps<typeof ResizeTrigger> {}
export interface StageTriggerProps extends ComponentProps<typeof StageTrigger> {}
export interface TitleProps extends ComponentProps<typeof Title> {}
export interface TriggerProps extends ComponentProps<typeof Trigger> {}

export const partAttrs = createPartAttrs(floatingPanelRecipe, 'floating-panel')

export type Translations = FloatingPanelIntlTranslations
