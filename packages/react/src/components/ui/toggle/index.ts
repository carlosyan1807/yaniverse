import { Indicator, Root, ToggleContext } from './primitives.ts'

export {
  ToggleContext,
  type ToggleContextProps,
  type UseToggleContext,
  type UseToggleProps,
  type UseToggleReturn,
  useToggle,
  useToggleContext,
} from './primitives.ts'

export const Toggle = Object.assign(
  Root,
  {
    Root,
    Indicator,
    Context: ToggleContext,
  },
  { displayName: 'Toggle' },
)

export {
  Indicator as ToggleIndicator,
  type IndicatorProps as ToggleIndicatorProps,
  Root as ToggleRoot,
  type RootProps as ToggleRootProps,
  type RootProps as ToggleProps,
} from './primitives.ts'
