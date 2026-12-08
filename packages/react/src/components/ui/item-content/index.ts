type ItemContentComponent = typeof ItemContentTarget & {
  Root: typeof ItemContentRoot
  Provider: typeof ItemContentProvider
  Before: typeof ItemContentBefore
  Content: typeof ItemContentContent
  Title: typeof ItemContentTitle
  Description: typeof ItemContentDescription
  After: typeof ItemContentAfter
  Leading: typeof ItemContentLeading
  Trailing: typeof ItemContentTrailing
  displayName?: string | undefined
}

import { ItemContent as ItemContentTarget } from './item-content.tsx'
import { ItemContentAfter } from './item-content-after.tsx'
import { ItemContentBefore } from './item-content-before.tsx'
import { ItemContentContent } from './item-content-content.tsx'
import { ItemContentDescription } from './item-content-description.tsx'
import { ItemContentLeading } from './item-content-leading.tsx'
import { ItemContentProvider } from './item-content-provider.tsx'
import { ItemContentRoot } from './item-content-root.tsx'
import { ItemContentTitle } from './item-content-title.tsx'
import { ItemContentTrailing } from './item-content-trailing.tsx'

export {
  type ItemContentPartsProps,
  itemContentPublicPropKeys,
  type WithItemContent,
} from './contracts.ts'

export const ItemContent: ItemContentComponent = Object.assign(
  ItemContentTarget,
  {
    Root: ItemContentRoot,
    Provider: ItemContentProvider,
    Before: ItemContentBefore,
    Content: ItemContentContent,
    Title: ItemContentTitle,
    Description: ItemContentDescription,
    After: ItemContentAfter,
    Leading: ItemContentLeading,
    Trailing: ItemContentTrailing,
  },
  { displayName: 'ItemContent' },
)

export { type ItemContentProps } from './item-content.tsx'
export { ItemContentAfter, type ItemContentAfterProps } from './item-content-after.tsx'
export { ItemContentBefore, type ItemContentBeforeProps } from './item-content-before.tsx'
export { ItemContentContent, type ItemContentContentProps } from './item-content-content.tsx'
export { ItemContentDescription, type ItemContentDescriptionProps } from './item-content-description.tsx'
export { ItemContentLeading, type ItemContentLeadingProps } from './item-content-leading.tsx'
export { ItemContentProvider, type ItemContentProviderProps } from './item-content-provider.tsx'
export { ItemContentRoot, type ItemContentRootProps } from './item-content-root.tsx'
export { ItemContentTitle, type ItemContentTitleProps } from './item-content-title.tsx'
export { ItemContentTrailing, type ItemContentTrailingProps } from './item-content-trailing.tsx'
