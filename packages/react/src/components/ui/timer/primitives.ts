'use client'

import { Timer } from '@ark-ui/react/timer'
import type { ComponentProps } from 'react'

import { timerRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext, withTranslations } from '#/components/shared/index.ts'

import { timerTranslations } from './translations.ts'

export {
  TimerContext,
  type TimerContextProps,
  type UseTimerContext,
  type UseTimerProps,
  type UseTimerReturn,
  useTimer,
  useTimerContext,
} from '@ark-ui/react/timer'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(timerRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(Timer.RootProvider, { styledPart: 'root' })
/** @element div */
export const Root = withTranslations(withProvider(Timer.Root, 'root'), 'timer', timerTranslations)
/** @element button */
export const ActionTrigger = withContext(Timer.ActionTrigger, 'actionTrigger')
/** @element div */
export const Area = withContext(Timer.Area, 'area')
/** @element div */
export const Control = withContext(Timer.Control, 'control')
/** @element div */
export const Item = withContext(Timer.Item, 'item')
/** @element div */
export const Separator = withContext(Timer.Separator, 'separator')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface ActionTriggerProps extends ComponentProps<typeof ActionTrigger> {}
export interface AreaProps extends ComponentProps<typeof Area> {}
export interface ControlProps extends ComponentProps<typeof Control> {}
export interface ItemProps extends ComponentProps<typeof Item> {}
export interface SeparatorProps extends ComponentProps<typeof Separator> {}

export const partAttrs = createPartAttrs(timerRecipe, 'timer')

export type Translations = NonNullable<ComponentProps<typeof Timer.Root>['translations']>
