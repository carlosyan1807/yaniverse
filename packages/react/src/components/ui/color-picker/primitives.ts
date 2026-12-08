'use client'

import { ColorPicker } from '@ark-ui/react/color-picker'
import type { ComponentProps } from 'react'

import { colorPickerRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

export {
  type Color,
  type ColorPickerColorFormat,
  ColorPickerContext,
  type ColorPickerContextProps,
  type ColorPickerFocusOutsideEvent,
  type ColorPickerFormatChangeDetails,
  ColorPickerHiddenInput as HiddenInput,
  type ColorPickerHiddenInputBaseProps,
  type ColorPickerHiddenInputProps as HiddenInputProps,
  type ColorPickerInteractOutsideEvent,
  type ColorPickerOpenChangeDetails,
  type ColorPickerPointerDownOutsideEvent,
  type ColorPickerValueChangeDetails,
  parseColor,
  type UseColorPickerContext,
  type UseColorPickerProps,
  type UseColorPickerReturn,
  useColorPicker,
  useColorPickerContext,
} from '@ark-ui/react/color-picker'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } =
  createStyleContext(colorPickerRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(ColorPicker.RootProvider, { styledPart: 'root' })
export const Root = withProvider(ColorPicker.Root, 'root')
/** @element div */
export const Area = withContext(ColorPicker.Area, 'area')
/** @element div */
export const AreaBackground = withContext(ColorPicker.AreaBackground, 'areaBackground')
/** @element div */
export const AreaThumb = withContext(ColorPicker.AreaThumb, 'areaThumb')
/** @element input */
export const ChannelInput = withContext(ColorPicker.ChannelInput, 'channelInput')
/** @element div */
export const ChannelSlider = withContext(ColorPicker.ChannelSlider, 'channelSlider')
/** @element label */
export const ChannelSliderLabel = withContext(ColorPicker.ChannelSliderLabel, 'channelSliderLabel')
/** @element div */
export const ChannelSliderThumb = withContext(ColorPicker.ChannelSliderThumb, 'channelSliderThumb')
/** @element div */
export const ChannelSliderTrack = withContext(ColorPicker.ChannelSliderTrack, 'channelSliderTrack')
/** @element span */
export const ChannelSliderValueText = withContext(ColorPicker.ChannelSliderValueText, 'channelSliderValueText')
export const Content = withContext(ColorPicker.Content, 'content')
/** @element div */
export const Control = withContext(ColorPicker.Control, 'control')
/** @element button */
export const EyeDropperTrigger = withContext(ColorPicker.EyeDropperTrigger, 'eyeDropperTrigger')
/** @element select */
export const FormatSelect = withContext(ColorPicker.FormatSelect, 'formatSelect')
/** @element button */
export const FormatTrigger = withContext(ColorPicker.FormatTrigger, 'formatTrigger')
/** @element label */
export const Label = withContext(ColorPicker.Label, 'label')
export const Positioner = withContext(ColorPicker.Positioner, 'positioner')
/** @element div */
export const Swatch = withContext(ColorPicker.Swatch, 'swatch')
/** @element div */
export const SwatchGroup = withContext(ColorPicker.SwatchGroup, 'swatchGroup')
/** @element div */
export const SwatchIndicator = withContext(ColorPicker.SwatchIndicator, 'swatchIndicator')
/** @element button */
export const SwatchTrigger = withContext(ColorPicker.SwatchTrigger, 'swatchTrigger')
/** @element div */
export const TransparencyGrid = withContext(ColorPicker.TransparencyGrid, 'transparencyGrid')
/** @element button */
export const Trigger = withContext(ColorPicker.Trigger, 'trigger')
/** @element div */
export const ValueSwatch = withContext(ColorPicker.ValueSwatch, 'valueSwatch')
/** @element span */
export const ValueText = withContext(ColorPicker.ValueText, 'valueText')
/** @element div */
export const View = withContext(ColorPicker.View, 'view')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface AreaProps extends ComponentProps<typeof Area> {}
export interface AreaBackgroundProps extends ComponentProps<typeof AreaBackground> {}
export interface AreaThumbProps extends ComponentProps<typeof AreaThumb> {}
export interface ChannelInputProps extends ComponentProps<typeof ChannelInput> {}
export interface ChannelSliderProps extends ComponentProps<typeof ChannelSlider> {}
export interface ChannelSliderLabelProps extends ComponentProps<typeof ChannelSliderLabel> {}
export interface ChannelSliderThumbProps extends ComponentProps<typeof ChannelSliderThumb> {}
export interface ChannelSliderTrackProps extends ComponentProps<typeof ChannelSliderTrack> {}
export interface ChannelSliderValueTextProps extends ComponentProps<typeof ChannelSliderValueText> {}
export interface ContentProps extends ComponentProps<typeof Content> {}
export interface ControlProps extends ComponentProps<typeof Control> {}
export interface EyeDropperTriggerProps extends ComponentProps<typeof EyeDropperTrigger> {}
export interface FormatSelectProps extends ComponentProps<typeof FormatSelect> {}
export interface FormatTriggerProps extends ComponentProps<typeof FormatTrigger> {}
export interface LabelProps extends ComponentProps<typeof Label> {}
export interface PositionerProps extends ComponentProps<typeof Positioner> {}
export interface SwatchProps extends ComponentProps<typeof Swatch> {}
export interface SwatchGroupProps extends ComponentProps<typeof SwatchGroup> {}
export interface SwatchIndicatorProps extends ComponentProps<typeof SwatchIndicator> {}
export interface SwatchTriggerProps extends ComponentProps<typeof SwatchTrigger> {}
export interface TransparencyGridProps extends ComponentProps<typeof TransparencyGrid> {}
export interface TriggerProps extends ComponentProps<typeof Trigger> {}
export interface ValueSwatchProps extends ComponentProps<typeof ValueSwatch> {}
export interface ValueTextProps extends ComponentProps<typeof ValueText> {}
export interface ViewProps extends ComponentProps<typeof View> {}

export const partAttrs = createPartAttrs(colorPickerRecipe, 'color-picker')
