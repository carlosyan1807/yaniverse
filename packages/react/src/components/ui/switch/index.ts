import { Control, Label, RootProvider, SwitchContext, Thumb } from './primitives.ts'
import { SwitchRoot } from './switch-root.tsx'

export {
  type SwitchCheckedChangeDetails,
  SwitchContext,
  type SwitchContextProps,
  type UseSwitchContext,
  type UseSwitchProps,
  type UseSwitchReturn,
  useSwitch,
  useSwitchContext,
} from './primitives.ts'

export const Switch = Object.assign(
  SwitchRoot,
  {
    Root: SwitchRoot,
    RootProvider,
    Control,
    Label,
    Thumb,
    Context: SwitchContext,
  },
  { displayName: 'Switch' },
)

export {
  Control as SwitchControl,
  type ControlProps as SwitchControlProps,
  Label as SwitchLabel,
  type LabelProps as SwitchLabelProps,
  RootProvider as SwitchRootProvider,
  type RootProviderProps as SwitchRootProviderProps,
  Thumb as SwitchThumb,
  type ThumbProps as SwitchThumbProps,
} from './primitives.ts'
export { SwitchRoot, type SwitchRootProps, type SwitchRootProps as SwitchProps } from './switch-root.tsx'
