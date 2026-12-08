import { Content, Item, Link, Nav, Root, RootProvider, Title, TocContext } from './primitives.ts'
import { TocList } from './toc-list.tsx'

export {
  type TocActiveChangeDetails,
  TocContext,
  type TocContextProps,
  type TocItemData,
  type UseTocContext,
  type UseTocProps,
  type UseTocReturn,
  useToc,
  useTocContext,
} from './primitives.ts'

export const Toc = Object.assign(
  Root,
  {
    Root,
    RootProvider,
    Content,
    Item,
    Link,
    List: TocList,
    Nav,
    Title,
    Context: TocContext,
  },
  { displayName: 'Toc' },
)

export {
  Content as TocContent,
  type ContentProps as TocContentProps,
  Item as TocItem,
  type ItemProps as TocItemProps,
  Link as TocLink,
  type LinkProps as TocLinkProps,
  Nav as TocNav,
  type NavProps as TocNavProps,
  Root as TocRoot,
  type RootProps as TocRootProps,
  type RootProps as TocProps,
  RootProvider as TocRootProvider,
  type RootProviderProps as TocRootProviderProps,
  Title as TocTitle,
  type TitleProps as TocTitleProps,
} from './primitives.ts'
export { TocList, type TocListProps } from './toc-list.tsx'
