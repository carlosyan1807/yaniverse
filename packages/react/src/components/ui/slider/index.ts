import {
  Control,
  DraggingIndicator,
  Label,
  Marker,
  MarkerGroup,
  Range,
  Root,
  RootProvider,
  SliderContext,
  Track,
  ValueText,
} from './primitives.ts'
import { SliderThumb } from './slider-thumb.tsx'

export {
  SliderContext,
  type SliderContextProps,
  type SliderFocusChangeDetails,
  type SliderValueChangeDetails,
  type UseSliderContext,
  type UseSliderProps,
  type UseSliderReturn,
  useSlider,
  useSliderContext,
} from './primitives.ts'

export const Slider = Object.assign(
  Root,
  {
    Root,
    RootProvider,
    Control,
    DraggingIndicator,
    Label,
    Marker,
    MarkerGroup,
    Range,
    Thumb: SliderThumb,
    Track,
    ValueText,
    Context: SliderContext,
  },
  { displayName: 'Slider' },
)

export {
  Control as SliderControl,
  type ControlProps as SliderControlProps,
  DraggingIndicator as SliderDraggingIndicator,
  type DraggingIndicatorProps as SliderDraggingIndicatorProps,
  Label as SliderLabel,
  type LabelProps as SliderLabelProps,
  Marker as SliderMarker,
  MarkerGroup as SliderMarkerGroup,
  type MarkerGroupProps as SliderMarkerGroupProps,
  type MarkerProps as SliderMarkerProps,
  Range as SliderRange,
  type RangeProps as SliderRangeProps,
  Root as SliderRoot,
  type RootProps as SliderRootProps,
  type RootProps as SliderProps,
  RootProvider as SliderRootProvider,
  type RootProviderProps as SliderRootProviderProps,
  Track as SliderTrack,
  type TrackProps as SliderTrackProps,
  ValueText as SliderValueText,
  type ValueTextProps as SliderValueTextProps,
} from './primitives.ts'
export { SliderThumb, type SliderThumbProps } from './slider-thumb.tsx'
