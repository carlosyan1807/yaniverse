'use client'

import { ark } from '@ark-ui/react/factory'
import { Toast } from '@ark-ui/react/toast'
import type { ComponentProps } from 'react'

import { toastRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

export {
  type CreateToasterProps,
  type CreateToasterReturn,
  createToaster,
  type ToastActionOptions,
  ToastContext,
  type ToastContextProps,
  Toaster as ToasterPrimitive,
  type ToasterProps as ToasterPrimitiveProps,
  type ToastOptions,
  type ToastPlacement,
  type ToastPromiseOptions,
  type ToastStatus,
  type ToastStatusChangeDetails,
  type ToastStoreProps,
  type ToastType,
  type UseToastContext,
  useToastContext,
} from '@ark-ui/react/toast'

const { withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(toastRecipe)

export { usePartProps, useStyleContext }

/** @element div */
export const Root = withProvider(Toast.Root, 'root')
/** @element button */
export const ActionTrigger = withContext(Toast.ActionTrigger, 'actionTrigger')
/** @element button */
export const CloseTrigger = withContext(Toast.CloseTrigger, 'closeTrigger')
/** @element div */
export const Description = withContext(Toast.Description, 'description')
/** @element div */
export const Title = withContext(Toast.Title, 'title')
export const Indicator = withContext(ark.span, 'indicator')
export const Progress = withContext(ark.div, 'progress')

export interface RootProps extends ComponentProps<typeof Root> {}
export interface ActionTriggerProps extends ComponentProps<typeof ActionTrigger> {}
export interface CloseTriggerProps extends ComponentProps<typeof CloseTrigger> {}
export interface DescriptionProps extends ComponentProps<typeof Description> {}
export interface TitleProps extends ComponentProps<typeof Title> {}
export interface IndicatorProps extends ComponentProps<typeof Indicator> {}
export interface ProgressProps extends ComponentProps<typeof Progress> {}

export const partAttrs = createPartAttrs(toastRecipe, 'toast')
