import {
  Control,
  ItemGroup,
  ItemGroupLabel,
  ItemIndicator,
  ItemText,
  Label,
  List,
  RootProvider,
  SelectContext,
  SelectItemContext,
  Trigger,
  ValueText,
} from './primitives.ts'
import { SelectClearTrigger } from './select-clear-trigger.tsx'
import { SelectContent } from './select-content.tsx'
import { SelectIndicator } from './select-indicator.tsx'
import { SelectIndicatorGroup } from './select-indicator-group.tsx'
import { SelectItem } from './select-item.tsx'
import { SelectRoot } from './select-root.tsx'

export {
  type CollectionItem,
  createListCollection,
  type ListCollection,
  SelectContext,
  type SelectContextProps,
  type SelectFocusOutsideEvent,
  type SelectHighlightChangeDetails,
  type SelectInteractOutsideEvent,
  SelectItemContext,
  type SelectItemContextProps,
  type SelectOpenChangeDetails,
  type SelectPointerDownOutsideEvent,
  type SelectPositioningOptions,
  type SelectScrollToIndexDetails,
  type SelectSelectionDetails,
  type SelectValueChangeDetails,
  type UseListCollectionProps,
  type UseSelectContext,
  type UseSelectItemContext,
  type UseSelectProps,
  type UseSelectReturn,
  useListCollection,
  useSelect,
  useSelectContext,
  useSelectItemContext,
} from './primitives.ts'

export const Select = Object.assign(
  SelectRoot,
  {
    Root: SelectRoot,
    RootProvider,
    ClearTrigger: SelectClearTrigger,
    Content: SelectContent,
    Control,
    Indicator: SelectIndicator,
    Item: SelectItem,
    ItemGroup,
    ItemGroupLabel,
    ItemIndicator,
    ItemText,
    Label,
    List,
    Trigger,
    ValueText,
    IndicatorGroup: SelectIndicatorGroup,
    Context: SelectContext,
    ItemContext: SelectItemContext,
  },
  { displayName: 'Select' },
)

export {
  Control as SelectControl,
  type ControlProps as SelectControlProps,
  ItemGroup as SelectItemGroup,
  ItemGroupLabel as SelectItemGroupLabel,
  type ItemGroupLabelProps as SelectItemGroupLabelProps,
  type ItemGroupProps as SelectItemGroupProps,
  ItemIndicator as SelectItemIndicator,
  type ItemIndicatorProps as SelectItemIndicatorProps,
  ItemText as SelectItemText,
  type ItemTextProps as SelectItemTextProps,
  Label as SelectLabel,
  type LabelProps as SelectLabelProps,
  List as SelectList,
  type ListProps as SelectListProps,
  RootProvider as SelectRootProvider,
  type RootProviderProps as SelectRootProviderProps,
  Trigger as SelectTrigger,
  type TriggerProps as SelectTriggerProps,
  ValueText as SelectValueText,
  type ValueTextProps as SelectValueTextProps,
} from './primitives.ts'
export { SelectClearTrigger, type SelectClearTriggerProps } from './select-clear-trigger.tsx'
export { SelectContent, type SelectContentProps } from './select-content.tsx'
export { SelectIndicator, type SelectIndicatorProps } from './select-indicator.tsx'
export { SelectIndicatorGroup, type SelectIndicatorGroupProps } from './select-indicator-group.tsx'
export { SelectItem, type SelectItemProps } from './select-item.tsx'
export { SelectRoot, type SelectRootProps, type SelectRootProps as SelectProps } from './select-root.tsx'
export { type SelectTranslations } from './translations.ts'
