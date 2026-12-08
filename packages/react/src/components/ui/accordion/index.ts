import {
  AccordionContext,
  AccordionItemContext,
  Item,
  ItemContent,
  ItemIndicator,
  ItemTrigger,
  Root,
  RootProvider,
} from './primitives.ts'

export {
  AccordionContext,
  type AccordionContextProps,
  type AccordionFocusChangeDetails,
  AccordionItemContext,
  type AccordionItemContextProps,
  type AccordionValueChangeDetails,
  type UseAccordionContext,
  type UseAccordionItemContext,
  type UseAccordionProps,
  type UseAccordionReturn,
  useAccordion,
  useAccordionContext,
  useAccordionItemContext,
} from './primitives.ts'

export const Accordion = Object.assign(
  Root,
  {
    Root,
    RootProvider,
    Item,
    ItemContent,
    ItemIndicator,
    ItemTrigger,
    Context: AccordionContext,
    ItemContext: AccordionItemContext,
  },
  { displayName: 'Accordion' },
)

export {
  Item as AccordionItem,
  ItemContent as AccordionItemContent,
  type ItemContentProps as AccordionItemContentProps,
  ItemIndicator as AccordionItemIndicator,
  type ItemIndicatorProps as AccordionItemIndicatorProps,
  type ItemProps as AccordionItemProps,
  ItemTrigger as AccordionItemTrigger,
  type ItemTriggerProps as AccordionItemTriggerProps,
  Root as AccordionRoot,
  type RootProps as AccordionRootProps,
  type RootProps as AccordionProps,
  RootProvider as AccordionRootProvider,
  type RootProviderProps as AccordionRootProviderProps,
} from './primitives.ts'
