import { Checkbox as CheckboxTarget } from './checkbox.tsx'
import { CheckboxGroup } from './checkbox-group.tsx'
import { CheckboxGroupProvider } from './checkbox-group-provider.tsx'
import { CheckboxIndicator } from './checkbox-indicator.tsx'
import { CheckboxRoot } from './checkbox-root.tsx'
import { CheckboxContext, Control, Label, RootProvider } from './primitives.ts'

export {
  type CheckboxCheckedChangeDetails,
  type CheckboxCheckedState,
  CheckboxContext,
  type CheckboxContextProps,
  type UseCheckboxContext,
  type UseCheckboxGroupContext,
  type UseCheckboxGroupProps,
  type UseCheckboxGroupReturn,
  type UseCheckboxProps,
  type UseCheckboxReturn,
  useCheckbox,
  useCheckboxContext,
  useCheckboxGroup,
  useCheckboxGroupContext,
} from './primitives.ts'

export const Checkbox = Object.assign(
  CheckboxTarget,
  {
    Root: CheckboxRoot,
    RootProvider,
    Control,
    Group: CheckboxGroup,
    Indicator: CheckboxIndicator,
    Label,
    GroupProvider: CheckboxGroupProvider,
    Context: CheckboxContext,
  },
  { displayName: 'Checkbox' },
)

export { type CheckboxProps } from './checkbox.tsx'
export { CheckboxGroup, type CheckboxGroupProps } from './checkbox-group.tsx'
export { CheckboxGroupProvider, type CheckboxGroupProviderProps } from './checkbox-group-provider.tsx'
export { CheckboxIndicator, type CheckboxIndicatorProps } from './checkbox-indicator.tsx'
export { CheckboxRoot, type CheckboxRootProps } from './checkbox-root.tsx'
export {
  Control as CheckboxControl,
  type ControlProps as CheckboxControlProps,
  Label as CheckboxLabel,
  type LabelProps as CheckboxLabelProps,
  RootProvider as CheckboxRootProvider,
  type RootProviderProps as CheckboxRootProviderProps,
} from './primitives.ts'
