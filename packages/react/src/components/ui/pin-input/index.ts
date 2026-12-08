import { PinInputRoot } from './pin-input-root.tsx'
import { Control, Input, Label, PinInputContext, RootProvider } from './primitives.ts'

export {
  PinInputContext,
  type PinInputContextProps,
  type PinInputValueChangeDetails,
  type PinInputValueInvalidDetails,
  type UsePinInputContext,
  type UsePinInputProps,
  type UsePinInputReturn,
  usePinInput,
  usePinInputContext,
} from './primitives.ts'

export const PinInput = Object.assign(
  PinInputRoot,
  {
    Root: PinInputRoot,
    RootProvider,
    Control,
    Input,
    Label,
    Context: PinInputContext,
  },
  { displayName: 'PinInput' },
)

export { PinInputRoot, type PinInputRootProps, type PinInputRootProps as PinInputProps } from './pin-input-root.tsx'
export {
  Control as PinInputControl,
  type ControlProps as PinInputControlProps,
  Input as PinInputInput,
  type InputProps as PinInputInputProps,
  Label as PinInputLabel,
  type LabelProps as PinInputLabelProps,
  RootProvider as PinInputRootProvider,
  type RootProviderProps as PinInputRootProviderProps,
} from './primitives.ts'
export { type PinInputTranslations } from './translations.ts'
