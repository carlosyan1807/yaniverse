import { ItemText, Label, RadioGroupContext, RadioGroupItemContext, RootProvider } from './primitives.ts'
import { RadioGroupItem } from './radio-group-item.tsx'
import { RadioGroupItemControl } from './radio-group-item-control.tsx'
import { RadioGroupRoot } from './radio-group-root.tsx'

export {
  RadioGroupContext,
  type RadioGroupContextProps,
  RadioGroupItemContext,
  type RadioGroupItemContextProps,
  type RadioGroupValueChangeDetails,
  type UseRadioGroupContext,
  type UseRadioGroupItemContext,
  type UseRadioGroupProps,
  type UseRadioGroupReturn,
  useRadioGroup,
  useRadioGroupContext,
  useRadioGroupItemContext,
} from './primitives.ts'

export const RadioGroup = Object.assign(
  RadioGroupRoot,
  {
    Root: RadioGroupRoot,
    RootProvider,
    Item: RadioGroupItem,
    ItemControl: RadioGroupItemControl,
    ItemText,
    Label,
    Context: RadioGroupContext,
    ItemContext: RadioGroupItemContext,
  },
  { displayName: 'RadioGroup' },
)

export {
  ItemText as RadioGroupItemText,
  type ItemTextProps as RadioGroupItemTextProps,
  Label as RadioGroupLabel,
  type LabelProps as RadioGroupLabelProps,
  RootProvider as RadioGroupRootProvider,
  type RootProviderProps as RadioGroupRootProviderProps,
} from './primitives.ts'
export { RadioGroupItem, type RadioGroupItemProps } from './radio-group-item.tsx'
export { RadioGroupItemControl, type RadioGroupItemControlProps } from './radio-group-item-control.tsx'
export {
  RadioGroupRoot,
  type RadioGroupRootProps,
  type RadioGroupRootProps as RadioGroupProps,
} from './radio-group-root.tsx'
