import { Item, Root, RootProvider, ToggleGroupContext } from './primitives.ts'

export {
  ToggleGroupContext,
  type ToggleGroupContextProps,
  type ToggleGroupValueChangeDetails,
  type UseToggleGroupContext,
  type UseToggleGroupProps,
  type UseToggleGroupReturn,
  useToggleGroup,
  useToggleGroupContext,
} from './primitives.ts'

export const ToggleGroup = Object.assign(
  Root,
  {
    Root,
    RootProvider,
    Item,
    Context: ToggleGroupContext,
  },
  { displayName: 'ToggleGroup' },
)

export {
  Item as ToggleGroupItem,
  type ItemProps as ToggleGroupItemProps,
  Root as ToggleGroupRoot,
  type RootProps as ToggleGroupRootProps,
  type RootProps as ToggleGroupProps,
  RootProvider as ToggleGroupRootProvider,
  type RootProviderProps as ToggleGroupRootProviderProps,
} from './primitives.ts'
