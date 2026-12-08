import { ComboboxClearTrigger } from './combobox-clear-trigger.tsx'
import { ComboboxContent } from './combobox-content.tsx'
import { ComboboxIndicatorGroup } from './combobox-indicator-group.tsx'
import { ComboboxItem } from './combobox-item.tsx'
import { ComboboxLeading } from './combobox-leading.tsx'
import { ComboboxTrailing } from './combobox-trailing.tsx'
import { ComboboxTrigger } from './combobox-trigger.tsx'
import {
  ComboboxContext,
  ComboboxItemContext,
  Control,
  Empty,
  Input,
  ItemGroup,
  ItemGroupLabel,
  ItemIndicator,
  ItemText,
  Label,
  List,
  Root,
  RootProvider,
} from './primitives.ts'

export {
  type CollectionItem,
  ComboboxContext,
  type ComboboxContextProps,
  type ComboboxFocusOutsideEvent,
  type ComboboxHighlightChangeDetails,
  type ComboboxInputValueChangeDetails,
  type ComboboxInteractOutsideEvent,
  ComboboxItemContext,
  type ComboboxItemContextProps,
  type ComboboxOpenChangeDetails,
  type ComboboxPointerDownOutsideEvent,
  type ComboboxSelectionDetails,
  type ComboboxValueChangeDetails,
  createListCollection,
  type ListCollection,
  type UseComboboxContext,
  type UseComboboxItemContext,
  type UseComboboxProps,
  type UseComboboxReturn,
  type UseListCollectionProps,
  useCombobox,
  useComboboxContext,
  useComboboxItemContext,
  useListCollection,
} from './primitives.ts'

export const Combobox = Object.assign(
  Root,
  {
    Root,
    RootProvider,
    ClearTrigger: ComboboxClearTrigger,
    Content: ComboboxContent,
    Control,
    Empty,
    Input,
    Item: ComboboxItem,
    ItemGroup,
    ItemGroupLabel,
    ItemIndicator,
    ItemText,
    Label,
    List,
    Trigger: ComboboxTrigger,
    IndicatorGroup: ComboboxIndicatorGroup,
    Leading: ComboboxLeading,
    Trailing: ComboboxTrailing,
    Context: ComboboxContext,
    ItemContext: ComboboxItemContext,
  },
  { displayName: 'Combobox' },
)

export { ComboboxClearTrigger, type ComboboxClearTriggerProps } from './combobox-clear-trigger.tsx'
export { ComboboxContent, type ComboboxContentProps } from './combobox-content.tsx'
export { ComboboxIndicatorGroup, type ComboboxIndicatorGroupProps } from './combobox-indicator-group.tsx'
export { ComboboxItem, type ComboboxItemProps } from './combobox-item.tsx'
export { ComboboxLeading, type ComboboxLeadingProps } from './combobox-leading.tsx'
export { ComboboxTrailing, type ComboboxTrailingProps } from './combobox-trailing.tsx'
export { ComboboxTrigger, type ComboboxTriggerProps } from './combobox-trigger.tsx'
export {
  Control as ComboboxControl,
  type ControlProps as ComboboxControlProps,
  Empty as ComboboxEmpty,
  type EmptyProps as ComboboxEmptyProps,
  Input as ComboboxInput,
  type InputProps as ComboboxInputProps,
  ItemGroup as ComboboxItemGroup,
  ItemGroupLabel as ComboboxItemGroupLabel,
  type ItemGroupLabelProps as ComboboxItemGroupLabelProps,
  type ItemGroupProps as ComboboxItemGroupProps,
  ItemIndicator as ComboboxItemIndicator,
  type ItemIndicatorProps as ComboboxItemIndicatorProps,
  ItemText as ComboboxItemText,
  type ItemTextProps as ComboboxItemTextProps,
  Label as ComboboxLabel,
  type LabelProps as ComboboxLabelProps,
  List as ComboboxList,
  type ListProps as ComboboxListProps,
  Root as ComboboxRoot,
  type RootProps as ComboboxRootProps,
  type RootProps as ComboboxProps,
  RootProvider as ComboboxRootProvider,
  type RootProviderProps as ComboboxRootProviderProps,
} from './primitives.ts'
export { type ComboboxTranslations } from './translations.ts'
