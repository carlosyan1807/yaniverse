'use client'

import { Dialog } from '@ark-ui/react/dialog'
import type { ComponentProps } from 'react'

import { dialogRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

export {
  DialogContext,
  type DialogContextProps,
  type DialogFocusOutsideEvent,
  type DialogInteractOutsideEvent,
  type DialogOpenChangeDetails,
  type DialogPointerDownOutsideEvent,
  type DialogTriggerValueChangeDetails,
  type UseDialogContext,
  type UseDialogProps,
  type UseDialogReturn,
  useDialog,
  useDialogContext,
} from '@ark-ui/react/dialog'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(dialogRecipe)

export { usePartProps, useStyleContext }

/**
 * 由外部 root 状态驱动。
 *
 * @element none
 */
export const RootProvider = withRootProvider(Dialog.RootProvider)
/**
 * 提供受控状态与上下文。
 *
 * @element none
 */
export const Root = withProvider(Dialog.Root, 'root')
export const Backdrop = withContext(Dialog.Backdrop, 'backdrop')
/** @element button */
export const CloseTrigger = withContext(Dialog.CloseTrigger, 'closeTrigger')
export const Content = withContext(Dialog.Content, 'content')
/** @element div */
export const Description = withContext(Dialog.Description, 'description')
export const Positioner = withContext(Dialog.Positioner, 'positioner')
/** @element h2 */
export const Title = withContext(Dialog.Title, 'title')
/** @element button */
export const Trigger = withContext(Dialog.Trigger, 'trigger')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface BackdropProps extends ComponentProps<typeof Backdrop> {}
export interface CloseTriggerProps extends ComponentProps<typeof CloseTrigger> {}
export interface ContentProps extends ComponentProps<typeof Content> {}
export interface DescriptionProps extends ComponentProps<typeof Description> {}
export interface PositionerProps extends ComponentProps<typeof Positioner> {}
export interface TitleProps extends ComponentProps<typeof Title> {}
export interface TriggerProps extends ComponentProps<typeof Trigger> {}

export const partAttrs = createPartAttrs(dialogRecipe, 'dialog')
