import {
  Circle,
  CircleRange,
  CircleTrack,
  Label,
  ProgressContext,
  Range,
  Root,
  RootProvider,
  Track,
  ValueText,
  View,
} from './primitives.ts'
import { ProgressCircleContainer } from './progress-circle-container.tsx'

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
} from './primitives.ts'

export const Progress = Object.assign(
  Root,
  {
    Root,
    RootProvider,
    Circle,
    CircleRange,
    CircleTrack,
    Label,
    Range,
    Track,
    ValueText,
    View,
    CircleContainer: ProgressCircleContainer,
    Context: ProgressContext,
  },
  { displayName: 'Progress' },
)

export {
  Circle as ProgressCircle,
  type CircleProps as ProgressCircleProps,
  CircleRange as ProgressCircleRange,
  type CircleRangeProps as ProgressCircleRangeProps,
  CircleTrack as ProgressCircleTrack,
  type CircleTrackProps as ProgressCircleTrackProps,
  Label as ProgressLabel,
  type LabelProps as ProgressLabelProps,
  Range as ProgressRange,
  type RangeProps as ProgressRangeProps,
  Root as ProgressRoot,
  type RootProps as ProgressRootProps,
  type RootProps as ProgressProps,
  RootProvider as ProgressRootProvider,
  type RootProviderProps as ProgressRootProviderProps,
  Track as ProgressTrack,
  type TrackProps as ProgressTrackProps,
  ValueText as ProgressValueText,
  type ValueTextProps as ProgressValueTextProps,
  View as ProgressView,
  type ViewProps as ProgressViewProps,
} from './primitives.ts'
export { ProgressCircleContainer, type ProgressCircleContainerProps } from './progress-circle-container.tsx'
export { type ProgressTranslations } from './translations.ts'
