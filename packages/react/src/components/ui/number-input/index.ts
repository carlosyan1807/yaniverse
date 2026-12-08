import { NumberInputDecrementTrigger } from './number-input-decrement-trigger.tsx'
import { NumberInputIncrementTrigger } from './number-input-increment-trigger.tsx'
import { NumberInputLeading } from './number-input-leading.tsx'
import { NumberInputStepperGroup } from './number-input-stepper-group.tsx'
import { NumberInputTrailing } from './number-input-trailing.tsx'
import { Control, Input, Label, NumberInputContext, Root, RootProvider, Scrubber, ValueText } from './primitives.ts'

export {
  NumberInputContext,
  type NumberInputContextProps,
  type NumberInputFocusChangeDetails,
  type NumberInputValueChangeDetails,
  type NumberInputValueInvalidDetails,
  type UseNumberInputContext,
  type UseNumberInputProps,
  type UseNumberInputReturn,
  useNumberInput,
  useNumberInputContext,
} from './primitives.ts'

export const NumberInput = Object.assign(
  Root,
  {
    Root,
    RootProvider,
    Control,
    DecrementTrigger: NumberInputDecrementTrigger,
    IncrementTrigger: NumberInputIncrementTrigger,
    Input,
    Label,
    Scrubber,
    ValueText,
    Leading: NumberInputLeading,
    Trailing: NumberInputTrailing,
    StepperGroup: NumberInputStepperGroup,
    Context: NumberInputContext,
  },
  { displayName: 'NumberInput' },
)

export {
  NumberInputDecrementTrigger,
  type NumberInputDecrementTriggerProps,
} from './number-input-decrement-trigger.tsx'
export {
  NumberInputIncrementTrigger,
  type NumberInputIncrementTriggerProps,
} from './number-input-increment-trigger.tsx'
export { NumberInputLeading, type NumberInputLeadingProps } from './number-input-leading.tsx'
export { NumberInputStepperGroup, type NumberInputStepperGroupProps } from './number-input-stepper-group.tsx'
export { NumberInputTrailing, type NumberInputTrailingProps } from './number-input-trailing.tsx'
export {
  Control as NumberInputControl,
  type ControlProps as NumberInputControlProps,
  Input as NumberInputInput,
  type InputProps as NumberInputInputProps,
  Label as NumberInputLabel,
  type LabelProps as NumberInputLabelProps,
  Root as NumberInputRoot,
  type RootProps as NumberInputRootProps,
  type RootProps as NumberInputProps,
  RootProvider as NumberInputRootProvider,
  type RootProviderProps as NumberInputRootProviderProps,
  Scrubber as NumberInputScrubber,
  type ScrubberProps as NumberInputScrubberProps,
  ValueText as NumberInputValueText,
  type ValueTextProps as NumberInputValueTextProps,
} from './primitives.ts'
export { type NumberInputTranslations } from './translations.ts'
