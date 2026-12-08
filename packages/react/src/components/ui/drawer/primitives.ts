'use client'

import { Drawer } from '@ark-ui/react/drawer'
import type { ComponentProps } from 'react'

import { drawerRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

export {
  DrawerContext,
  type DrawerContextProps,
  type DrawerOpenChangeDetails,
  type DrawerSnapPointChangeDetails,
  type DrawerTriggerValueChangeDetails,
  type UseDrawerContext,
  type UseDrawerProps,
  type UseDrawerReturn,
  type UseDrawerStackContext,
  useDrawer,
  useDrawerContext,
  useDrawerStackContext,
} from '@ark-ui/react/drawer'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(drawerRecipe)

export { usePartProps, useStyleContext }

/**
 * 由外部 root 状态驱动。
 *
 * @element none
 */
export const RootProvider = withRootProvider(Drawer.RootProvider)
/**
 * 提供受控状态与上下文。
 *
 * @element none
 */
export const Root = withProvider(Drawer.Root, 'root')
export const Backdrop = withContext(Drawer.Backdrop, 'backdrop')
/** @element button */
export const CloseTrigger = withContext(Drawer.CloseTrigger, 'closeTrigger')
export const Content = withContext(Drawer.Content, 'content')
/** @element div */
export const Description = withContext(Drawer.Description, 'description')
/** @element div */
export const Grabber = withContext(Drawer.Grabber, 'grabber')
/** @element div */
export const GrabberIndicator = withContext(Drawer.GrabberIndicator, 'grabberIndicator')
/** @element div */
export const Indent = withContext(Drawer.Indent, 'indent')
/** @element div */
export const IndentBackground = withContext(Drawer.IndentBackground, 'indentBackground')
export const Positioner = withContext(Drawer.Positioner, 'positioner')
/**
 * 用于包裹多个抽屉根。
 *
 * @element none
 */
export const Stack = withContext(Drawer.Stack, 'stack')
/** @element div */
export const SwipeArea = withContext(Drawer.SwipeArea, 'swipeArea')
/** @element h2 */
export const Title = withContext(Drawer.Title, 'title')
/** @element button */
export const Trigger = withContext(Drawer.Trigger, 'trigger')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface BackdropProps extends ComponentProps<typeof Backdrop> {}
export interface CloseTriggerProps extends ComponentProps<typeof CloseTrigger> {}
export interface ContentProps extends ComponentProps<typeof Content> {}
export interface DescriptionProps extends ComponentProps<typeof Description> {}
export interface GrabberProps extends ComponentProps<typeof Grabber> {}
export interface GrabberIndicatorProps extends ComponentProps<typeof GrabberIndicator> {}
export interface IndentProps extends ComponentProps<typeof Indent> {}
export interface IndentBackgroundProps extends ComponentProps<typeof IndentBackground> {}
export interface PositionerProps extends ComponentProps<typeof Positioner> {}
export interface StackProps extends ComponentProps<typeof Stack> {}
export interface SwipeAreaProps extends ComponentProps<typeof SwipeArea> {}
export interface TitleProps extends ComponentProps<typeof Title> {}
export interface TriggerProps extends ComponentProps<typeof Trigger> {}

export const partAttrs = createPartAttrs(drawerRecipe, 'drawer')
