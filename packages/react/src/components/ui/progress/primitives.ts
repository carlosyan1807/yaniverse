'use client'

import { ark } from '@ark-ui/react/factory'
import { Progress } from '@ark-ui/react/progress'
import type { ComponentProps } from 'react'

import { progressRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext, withTranslations } from '#/components/shared/index.ts'

import { progressTranslations } from './translations.ts'

export {
  ProgressContext,
  type ProgressContextProps,
  type ProgressValueChangeDetails,
  type ProgressValueTranslationDetails,
  type UseProgressContext,
  type UseProgressProps,
  type UseProgressReturn,
  useProgress,
  useProgressContext,
} from '@ark-ui/react/progress'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } =
  createStyleContext(progressRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(Progress.RootProvider, { styledPart: 'root' })
/** @element div */
export const Root = withTranslations(withProvider(Progress.Root, 'root'), 'progress', progressTranslations)
/** @element svg */
export const Circle = withContext(Progress.Circle, 'circle')
/** @element circle */
export const CircleRange = withContext(Progress.CircleRange, 'circleRange')
/** @element circle */
export const CircleTrack = withContext(Progress.CircleTrack, 'circleTrack')
/** @element span */
export const Label = withContext(Progress.Label, 'label')
/** @element div */
export const Range = withContext(Progress.Range, 'range')
/** @element div */
export const Track = withContext(Progress.Track, 'track')
/** @element span */
export const ValueText = withContext(Progress.ValueText, 'valueText')
/** @element span */
export const View = withContext(Progress.View, 'view')
export const CircleContainer = withContext(ark.div, 'circleContainer')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface CircleProps extends ComponentProps<typeof Circle> {}
export interface CircleRangeProps extends ComponentProps<typeof CircleRange> {}
export interface CircleTrackProps extends ComponentProps<typeof CircleTrack> {}
export interface LabelProps extends ComponentProps<typeof Label> {}
export interface RangeProps extends ComponentProps<typeof Range> {}
export interface TrackProps extends ComponentProps<typeof Track> {}
export interface ValueTextProps extends ComponentProps<typeof ValueText> {}
export interface ViewProps extends ComponentProps<typeof View> {}
export interface CircleContainerProps extends ComponentProps<typeof CircleContainer> {}

export const partAttrs = createPartAttrs(progressRecipe, 'progress')

export interface Translations extends NonNullable<ComponentProps<typeof Progress.Root>['translations']> {}
