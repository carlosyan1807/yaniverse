import { PaginationFirstTrigger } from './pagination-first-trigger.tsx'
import { PaginationItem } from './pagination-item.tsx'
import { PaginationLastTrigger } from './pagination-last-trigger.tsx'
import { PaginationNextTrigger } from './pagination-next-trigger.tsx'
import { PaginationPrevTrigger } from './pagination-prev-trigger.tsx'
import { PaginationRoot } from './pagination-root.tsx'
import { Ellipsis, PaginationContext, RootProvider } from './primitives.ts'

export {
  type PaginationAnchorProps,
  PaginationContext,
  type PaginationContextProps,
  type PaginationItemLabelDetails,
  type PaginationPageChangeDetails,
  type PaginationPageSizeChangeDetails,
  type PaginationPageUrlDetails,
  type UsePaginationContext,
  type UsePaginationProps,
  type UsePaginationReturn,
  usePagination,
  usePaginationContext,
} from './primitives.ts'

export const Pagination = Object.assign(
  PaginationRoot,
  {
    Root: PaginationRoot,
    RootProvider,
    Ellipsis,
    FirstTrigger: PaginationFirstTrigger,
    Item: PaginationItem,
    LastTrigger: PaginationLastTrigger,
    NextTrigger: PaginationNextTrigger,
    PrevTrigger: PaginationPrevTrigger,
    Context: PaginationContext,
  },
  { displayName: 'Pagination' },
)

export { PaginationFirstTrigger, type PaginationFirstTriggerProps } from './pagination-first-trigger.tsx'
export { PaginationItem, type PaginationItemProps } from './pagination-item.tsx'
export { PaginationLastTrigger, type PaginationLastTriggerProps } from './pagination-last-trigger.tsx'
export { PaginationNextTrigger, type PaginationNextTriggerProps } from './pagination-next-trigger.tsx'
export { PaginationPrevTrigger, type PaginationPrevTriggerProps } from './pagination-prev-trigger.tsx'
export {
  PaginationRoot,
  type PaginationRootProps,
  type PaginationRootProps as PaginationProps,
} from './pagination-root.tsx'
export {
  Ellipsis as PaginationEllipsis,
  type EllipsisProps as PaginationEllipsisProps,
  RootProvider as PaginationRootProvider,
  type RootProviderProps as PaginationRootProviderProps,
} from './primitives.ts'
export { type PaginationTranslations } from './translations.ts'
