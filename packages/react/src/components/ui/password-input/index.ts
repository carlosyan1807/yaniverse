import { PasswordInput as PasswordInputTarget } from './password-input.tsx'
import { PasswordInputIndicator } from './password-input-indicator.tsx'
import { PasswordInputLeading } from './password-input-leading.tsx'
import { PasswordInputTrailing } from './password-input-trailing.tsx'
import { PasswordInputVisibilityTrigger } from './password-input-visibility-trigger.tsx'
import { Control, Input, Label, PasswordInputContext, Root, RootProvider } from './primitives.ts'

export {
  PasswordInputContext,
  type PasswordInputContextProps,
  type PasswordInputVisibilityChangeDetails,
  type UsePasswordInputContext,
  type UsePasswordInputProps,
  type UsePasswordInputReturn,
  usePasswordInput,
  usePasswordInputContext,
} from './primitives.ts'

export const PasswordInput = Object.assign(
  PasswordInputTarget,
  {
    Root,
    RootProvider,
    Control,
    Indicator: PasswordInputIndicator,
    Input,
    Label,
    VisibilityTrigger: PasswordInputVisibilityTrigger,
    Leading: PasswordInputLeading,
    Trailing: PasswordInputTrailing,
    Context: PasswordInputContext,
  },
  { displayName: 'PasswordInput' },
)

export { type PasswordInputProps } from './password-input.tsx'
export { PasswordInputIndicator, type PasswordInputIndicatorProps } from './password-input-indicator.tsx'
export { PasswordInputLeading, type PasswordInputLeadingProps } from './password-input-leading.tsx'
export { PasswordInputTrailing, type PasswordInputTrailingProps } from './password-input-trailing.tsx'
export {
  PasswordInputVisibilityTrigger,
  type PasswordInputVisibilityTriggerProps,
} from './password-input-visibility-trigger.tsx'
export {
  Control as PasswordInputControl,
  type ControlProps as PasswordInputControlProps,
  Input as PasswordInputInput,
  type InputProps as PasswordInputInputProps,
  Label as PasswordInputLabel,
  type LabelProps as PasswordInputLabelProps,
  Root as PasswordInputRoot,
  type RootProps as PasswordInputRootProps,
  RootProvider as PasswordInputRootProvider,
  type RootProviderProps as PasswordInputRootProviderProps,
} from './primitives.ts'
export { type PasswordInputTranslations } from './translations.ts'
