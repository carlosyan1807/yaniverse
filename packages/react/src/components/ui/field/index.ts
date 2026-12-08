import { Field as FieldTarget } from './field.tsx'
import { FieldInput } from './field-input.tsx'
import { FieldTextarea } from './field-textarea.tsx'
import {
  ErrorText,
  FieldContext,
  HelperText,
  Item,
  Label,
  RequiredIndicator,
  Root,
  RootProvider,
  Select,
} from './primitives.ts'

export {
  FieldContext,
  type FieldContextProps,
  type UseFieldContext,
  type UseFieldProps,
  type UseFieldReturn,
  useField,
  useFieldContext,
} from './primitives.ts'

export const Field = Object.assign(
  FieldTarget,
  {
    Root,
    RootProvider,
    ErrorText,
    HintText: HelperText,
    Input: FieldInput,
    Item,
    Label,
    RequiredIndicator,
    Select,
    Textarea: FieldTextarea,
    Context: FieldContext,
  },
  { displayName: 'Field' },
)

export { type FieldProps } from './field.tsx'
export { FieldInput, type FieldInputProps } from './field-input.tsx'
export { FieldTextarea, type FieldTextareaProps } from './field-textarea.tsx'
export {
  ErrorText as FieldErrorText,
  type ErrorTextProps as FieldErrorTextProps,
  HelperText as FieldHintText,
  type HelperTextProps as FieldHintTextProps,
  Item as FieldItem,
  type ItemProps as FieldItemProps,
  Label as FieldLabel,
  type LabelProps as FieldLabelProps,
  RequiredIndicator as FieldRequiredIndicator,
  type RequiredIndicatorProps as FieldRequiredIndicatorProps,
  Root as FieldRoot,
  type RootProps as FieldRootProps,
  RootProvider as FieldRootProvider,
  type RootProviderProps as FieldRootProviderProps,
  Select as FieldSelect,
  type SelectProps as FieldSelectProps,
} from './primitives.ts'
