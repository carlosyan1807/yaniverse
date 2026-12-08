'use client'

import { Steps } from '@ark-ui/react/steps'
import type { ComponentProps } from 'react'

import { stepsRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

export {
  type StepChangeDetails,
  type StepInvalidDetails,
  StepsContext,
  type StepsContextProps,
  StepsItemContext,
  type StepsItemContextProps,
  type UseStepsContext,
  type UseStepsItemContext,
  type UseStepsProps,
  type UseStepsReturn,
  useSteps,
  useStepsContext,
  useStepsItemContext,
} from '@ark-ui/react/steps'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(stepsRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(Steps.RootProvider, { styledPart: 'root' })
/** @element div */
export const Root = withProvider(Steps.Root, 'root')
/** @element div */
export const CompletedContent = withContext(Steps.CompletedContent, 'completedContent')
/** @element div */
export const Content = withContext(Steps.Content, 'content')
/** @element div */
export const Indicator = withContext(Steps.Indicator, 'indicator')
/** @element div */
export const Item = withContext(Steps.Item, 'item')
/** @element div */
export const List = withContext(Steps.List, 'list')
/** @element button */
export const NextTrigger = withContext(Steps.NextTrigger, 'nextTrigger')
/** @element button */
export const PrevTrigger = withContext(Steps.PrevTrigger, 'prevTrigger')
/** @element div */
export const Progress = withContext(Steps.Progress, 'progress')
/** @element div */
export const Separator = withContext(Steps.Separator, 'separator')
/** @element button */
export const Trigger = withContext(Steps.Trigger, 'trigger')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface CompletedContentProps extends ComponentProps<typeof CompletedContent> {}
export interface ContentProps extends ComponentProps<typeof Content> {}
export interface IndicatorProps extends ComponentProps<typeof Indicator> {}
export interface ItemProps extends ComponentProps<typeof Item> {}
export interface ListProps extends ComponentProps<typeof List> {}
export interface NextTriggerProps extends ComponentProps<typeof NextTrigger> {}
export interface PrevTriggerProps extends ComponentProps<typeof PrevTrigger> {}
export interface ProgressProps extends ComponentProps<typeof Progress> {}
export interface SeparatorProps extends ComponentProps<typeof Separator> {}
export interface TriggerProps extends ComponentProps<typeof Trigger> {}

export const partAttrs = createPartAttrs(stepsRecipe, 'steps')
