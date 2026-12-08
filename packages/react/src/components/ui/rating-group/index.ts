import { Item, Label, RatingGroupContext, RatingGroupItemContext, Root, RootProvider } from './primitives.ts'
import { RatingGroupControl } from './rating-group-control.tsx'

export {
  RatingGroupContext,
  type RatingGroupContextProps,
  type RatingGroupHoverChangeDetails,
  RatingGroupItemContext,
  type RatingGroupItemContextProps,
  type RatingGroupValueChangeDetails,
  type UseRatingGroupContext,
  type UseRatingGroupItemContext,
  type UseRatingGroupProps,
  type UseRatingGroupReturn,
  useRatingGroup,
  useRatingGroupContext,
  useRatingGroupItemContext,
} from './primitives.ts'

export const RatingGroup = Object.assign(
  Root,
  {
    Root,
    RootProvider,
    Control: RatingGroupControl,
    Item,
    Label,
    Context: RatingGroupContext,
    ItemContext: RatingGroupItemContext,
  },
  { displayName: 'RatingGroup' },
)

export {
  Item as RatingGroupItem,
  type ItemProps as RatingGroupItemProps,
  Label as RatingGroupLabel,
  type LabelProps as RatingGroupLabelProps,
  Root as RatingGroupRoot,
  type RootProps as RatingGroupRootProps,
  type RootProps as RatingGroupProps,
  RootProvider as RatingGroupRootProvider,
  type RootProviderProps as RatingGroupRootProviderProps,
} from './primitives.ts'
export { RatingGroupControl, type RatingGroupControlProps } from './rating-group-control.tsx'
export { type RatingGroupTranslations } from './translations.ts'
