import { AngleSliderRoot } from './angle-slider-root.tsx'
import {
  AngleSliderContext,
  Control,
  Label,
  Marker,
  MarkerGroup,
  RootProvider,
  Thumb,
  ValueText,
} from './primitives.ts'

export {
  AngleSliderContext,
  type AngleSliderContextProps,
  type UseAngleSliderContext,
  type UseAngleSliderProps,
  type UseAngleSliderReturn,
  useAngleSlider,
  useAngleSliderContext,
} from './primitives.ts'

export const AngleSlider = Object.assign(
  AngleSliderRoot,
  {
    Root: AngleSliderRoot,
    RootProvider,
    Control,
    Label,
    Marker,
    MarkerGroup,
    Thumb,
    ValueText,
    Context: AngleSliderContext,
  },
  { displayName: 'AngleSlider' },
)

export {
  AngleSliderRoot,
  type AngleSliderRootProps,
  type AngleSliderRootProps as AngleSliderProps,
} from './angle-slider-root.tsx'
export {
  Control as AngleSliderControl,
  type ControlProps as AngleSliderControlProps,
  Label as AngleSliderLabel,
  type LabelProps as AngleSliderLabelProps,
  Marker as AngleSliderMarker,
  MarkerGroup as AngleSliderMarkerGroup,
  type MarkerGroupProps as AngleSliderMarkerGroupProps,
  type MarkerProps as AngleSliderMarkerProps,
  RootProvider as AngleSliderRootProvider,
  type RootProviderProps as AngleSliderRootProviderProps,
  Thumb as AngleSliderThumb,
  type ThumbProps as AngleSliderThumbProps,
  ValueText as AngleSliderValueText,
  type ValueTextProps as AngleSliderValueTextProps,
} from './primitives.ts'
