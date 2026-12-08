'use client'

import { AngleSlider } from '@ark-ui/react/angle-slider'
import type { ComponentProps } from 'react'

import { angleSliderRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

export {
  AngleSliderContext,
  type AngleSliderContextProps,
  AngleSliderHiddenInput as HiddenInput,
  type AngleSliderHiddenInputBaseProps,
  type AngleSliderHiddenInputProps as HiddenInputProps,
  type UseAngleSliderContext,
  type UseAngleSliderProps,
  type UseAngleSliderReturn,
  useAngleSlider,
  useAngleSliderContext,
} from '@ark-ui/react/angle-slider'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } =
  createStyleContext(angleSliderRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(AngleSlider.RootProvider, { styledPart: 'root' })
export const Root = withProvider(AngleSlider.Root, 'root')
/** @element div */
export const Control = withContext(AngleSlider.Control, 'control')
/** @element label */
export const Label = withContext(AngleSlider.Label, 'label')
/** @element span */
export const Marker = withContext(AngleSlider.Marker, 'marker')
/** @element div */
export const MarkerGroup = withContext(AngleSlider.MarkerGroup, 'markerGroup')
/** @element div */
export const Thumb = withContext(AngleSlider.Thumb, 'thumb')
/** @element span */
export const ValueText = withContext(AngleSlider.ValueText, 'valueText')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface ControlProps extends ComponentProps<typeof Control> {}
export interface LabelProps extends ComponentProps<typeof Label> {}
export interface MarkerProps extends ComponentProps<typeof Marker> {}
export interface MarkerGroupProps extends ComponentProps<typeof MarkerGroup> {}
export interface ThumbProps extends ComponentProps<typeof Thumb> {}
export interface ValueTextProps extends ComponentProps<typeof ValueText> {}

export const partAttrs = createPartAttrs(angleSliderRecipe, 'angle-slider')
