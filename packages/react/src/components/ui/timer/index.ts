import { ActionTrigger, Area, Control, Item, Root, RootProvider, Separator, TimerContext } from './primitives.ts'

export {
  TimerContext,
  type TimerContextProps,
  type UseTimerContext,
  type UseTimerProps,
  type UseTimerReturn,
  useTimer,
  useTimerContext,
} from './primitives.ts'

export const Timer = Object.assign(
  Root,
  {
    Root,
    RootProvider,
    ActionTrigger,
    Area,
    Control,
    Item,
    Separator,
    Context: TimerContext,
  },
  { displayName: 'Timer' },
)

export {
  ActionTrigger as TimerActionTrigger,
  type ActionTriggerProps as TimerActionTriggerProps,
  Area as TimerArea,
  type AreaProps as TimerAreaProps,
  Control as TimerControl,
  type ControlProps as TimerControlProps,
  Item as TimerItem,
  type ItemProps as TimerItemProps,
  Root as TimerRoot,
  type RootProps as TimerRootProps,
  type RootProps as TimerProps,
  RootProvider as TimerRootProvider,
  type RootProviderProps as TimerRootProviderProps,
  Separator as TimerSeparator,
  type SeparatorProps as TimerSeparatorProps,
} from './primitives.ts'
export { type TimerTranslations } from './translations.ts'
