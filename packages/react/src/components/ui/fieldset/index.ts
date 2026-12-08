import { Fieldset as FieldsetTarget } from './fieldset.tsx'
import { ErrorText, FieldsetContext, HelperText, Legend, Root, RootProvider } from './primitives.ts'

export {
  FieldsetContext,
  type FieldsetContextProps,
  type UseFieldsetContext,
  type UseFieldsetProps,
  type UseFieldsetReturn,
  useFieldset,
  useFieldsetContext,
} from './primitives.ts'

export const Fieldset = Object.assign(
  FieldsetTarget,
  {
    Root,
    RootProvider,
    ErrorText,
    HelperText,
    Legend,
    Context: FieldsetContext,
  },
  { displayName: 'Fieldset' },
)

export { type FieldsetProps } from './fieldset.tsx'
export {
  ErrorText as FieldsetErrorText,
  type ErrorTextProps as FieldsetErrorTextProps,
  HelperText as FieldsetHelperText,
  type HelperTextProps as FieldsetHelperTextProps,
  Legend as FieldsetLegend,
  type LegendProps as FieldsetLegendProps,
  Root as FieldsetRoot,
  type RootProps as FieldsetRootProps,
  RootProvider as FieldsetRootProvider,
  type RootProviderProps as FieldsetRootProviderProps,
} from './primitives.ts'
