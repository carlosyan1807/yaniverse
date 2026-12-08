import { Indicator, ItemText, Label, RootProvider, SegmentGroupContext, SegmentGroupItemContext } from './primitives.ts'
import { SegmentGroupItem } from './segment-group-item.tsx'
import { SegmentGroupList } from './segment-group-list.tsx'
import { SegmentGroupRoot } from './segment-group-root.tsx'

export {
  SegmentGroupContext,
  type SegmentGroupContextProps,
  SegmentGroupItemContext,
  type SegmentGroupItemContextProps,
  type SegmentGroupValueChangeDetails,
  type UseSegmentGroupContext,
  type UseSegmentGroupItemContext,
  type UseSegmentGroupProps,
  type UseSegmentGroupReturn,
  useSegmentGroup,
  useSegmentGroupContext,
  useSegmentGroupItemContext,
} from './primitives.ts'

export const SegmentGroup = Object.assign(
  SegmentGroupRoot,
  {
    Root: SegmentGroupRoot,
    RootProvider,
    Indicator,
    Item: SegmentGroupItem,
    ItemText,
    Label,
    List: SegmentGroupList,
    Context: SegmentGroupContext,
    ItemContext: SegmentGroupItemContext,
  },
  { displayName: 'SegmentGroup' },
)

export {
  Indicator as SegmentGroupIndicator,
  type IndicatorProps as SegmentGroupIndicatorProps,
  ItemText as SegmentGroupItemText,
  type ItemTextProps as SegmentGroupItemTextProps,
  Label as SegmentGroupLabel,
  type LabelProps as SegmentGroupLabelProps,
  RootProvider as SegmentGroupRootProvider,
  type RootProviderProps as SegmentGroupRootProviderProps,
} from './primitives.ts'
export { SegmentGroupItem, type SegmentGroupItemProps } from './segment-group-item.tsx'
export { SegmentGroupList, type SegmentGroupListProps } from './segment-group-list.tsx'
export {
  SegmentGroupRoot,
  type SegmentGroupRootProps,
  type SegmentGroupRootProps as SegmentGroupProps,
} from './segment-group-root.tsx'
