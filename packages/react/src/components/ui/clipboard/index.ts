import {
  ClipboardContext,
  Control,
  Indicator,
  Input,
  Label,
  Root,
  RootProvider,
  Trigger,
  ValueText,
} from './primitives.ts'

export {
  ClipboardContext,
  type ClipboardContextProps,
  type ClipboardCopyStatusDetails,
  type ClipboardValueChangeDetails,
  type UseClipboardContext,
  type UseClipboardProps,
  type UseClipboardReturn,
  useClipboard,
  useClipboardContext,
} from './primitives.ts'

export const Clipboard = Object.assign(
  Root,
  {
    Root,
    RootProvider,
    Control,
    Indicator,
    Input,
    Label,
    Trigger,
    ValueText,
    Context: ClipboardContext,
  },
  { displayName: 'Clipboard' },
)

export {
  Control as ClipboardControl,
  type ControlProps as ClipboardControlProps,
  Indicator as ClipboardIndicator,
  type IndicatorProps as ClipboardIndicatorProps,
  Input as ClipboardInput,
  type InputProps as ClipboardInputProps,
  Label as ClipboardLabel,
  type LabelProps as ClipboardLabelProps,
  Root as ClipboardRoot,
  type RootProps as ClipboardRootProps,
  type RootProps as ClipboardProps,
  RootProvider as ClipboardRootProvider,
  type RootProviderProps as ClipboardRootProviderProps,
  Trigger as ClipboardTrigger,
  type TriggerProps as ClipboardTriggerProps,
  ValueText as ClipboardValueText,
  type ValueTextProps as ClipboardValueTextProps,
} from './primitives.ts'
export { type ClipboardTranslations } from './translations.ts'
