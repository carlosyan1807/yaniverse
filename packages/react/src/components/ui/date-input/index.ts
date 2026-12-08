import { DateInputRoot } from './date-input-root.tsx'
import {
  Control,
  DateInputContext,
  DateInputSegmentContext,
  Label,
  RootProvider,
  Segment,
  SegmentGroup,
} from './primitives.ts'

export {
  DateInputContext,
  type DateInputContextProps,
  type DateInputDateValue,
  type DateInputFocusChangeDetails,
  type DateInputPlaceholderChangeDetails,
  DateInputSegmentContext,
  type DateInputSegmentContextProps,
  type DateInputSelectionMode,
  type DateInputValueChangeDetails,
  type UseDateInputContext,
  type UseDateInputProps,
  type UseDateInputReturn,
  useDateInput,
  useDateInputContext,
} from './primitives.ts'

export const DateInput = Object.assign(
  DateInputRoot,
  {
    Root: DateInputRoot,
    RootProvider,
    Control,
    Label,
    Segment,
    SegmentGroup,
    Context: DateInputContext,
    SegmentContext: DateInputSegmentContext,
  },
  { displayName: 'DateInput' },
)

export {
  DateInputRoot,
  type DateInputRootProps,
  type DateInputRootProps as DateInputProps,
} from './date-input-root.tsx'
export {
  Control as DateInputControl,
  type ControlProps as DateInputControlProps,
  Label as DateInputLabel,
  type LabelProps as DateInputLabelProps,
  RootProvider as DateInputRootProvider,
  type RootProviderProps as DateInputRootProviderProps,
  Segment as DateInputSegment,
  SegmentGroup as DateInputSegmentGroup,
  type SegmentGroupProps as DateInputSegmentGroupProps,
  type SegmentProps as DateInputSegmentProps,
} from './primitives.ts'
export { type DateInputTranslations } from './translations.ts'
