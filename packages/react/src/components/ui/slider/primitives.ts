'use client'

import { Slider } from '@ark-ui/react/slider'
import type { ComponentProps } from 'react'

import { sliderRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

export {
  SliderContext,
  type SliderContextProps,
  type SliderFocusChangeDetails,
  SliderHiddenInput as HiddenInput,
  type SliderHiddenInputBaseProps,
  type SliderHiddenInputProps as HiddenInputProps,
  type SliderValueChangeDetails,
  type UseSliderContext,
  type UseSliderProps,
  type UseSliderReturn,
  useSlider,
  useSliderContext,
} from '@ark-ui/react/slider'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(sliderRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(Slider.RootProvider, { styledPart: 'root' })
/** @element div */
export const Root = withProvider(Slider.Root, 'root')
/** @element div */
export const Control = withContext(Slider.Control, 'control')
/** @element span */
export const DraggingIndicator = withContext(Slider.DraggingIndicator, 'draggingIndicator')
/** @element label */
export const Label = withContext(Slider.Label, 'label')
/** @element span */
export const Marker = withContext(Slider.Marker, 'marker')
/** @element div */
export const MarkerGroup = withContext(Slider.MarkerGroup, 'markerGroup')
/** @element div */
export const Range = withContext(Slider.Range, 'range')
export const Thumb = withContext(Slider.Thumb, 'thumb')
/** @element div */
export const Track = withContext(Slider.Track, 'track')
/** @element span */
export const ValueText = withContext(Slider.ValueText, 'valueText')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface ControlProps extends ComponentProps<typeof Control> {}
export interface DraggingIndicatorProps extends ComponentProps<typeof DraggingIndicator> {}
export interface LabelProps extends ComponentProps<typeof Label> {}
export interface MarkerProps extends ComponentProps<typeof Marker> {}
export interface MarkerGroupProps extends ComponentProps<typeof MarkerGroup> {}
export interface RangeProps extends ComponentProps<typeof Range> {}
export interface ThumbProps extends ComponentProps<typeof Thumb> {}
export interface TrackProps extends ComponentProps<typeof Track> {}
export interface ValueTextProps extends ComponentProps<typeof ValueText> {}

export const partAttrs = createPartAttrs(sliderRecipe, 'slider')
