import { Content, Edge, Item, MarqueeContext, Root, RootProvider, Viewport } from './primitives.ts'

export {
  MarqueeContext,
  type MarqueeContextProps,
  type MarqueePauseStatusDetails,
  type MarqueeSide,
  type UseMarqueeContext,
  type UseMarqueeProps,
  type UseMarqueeReturn,
  useMarquee,
  useMarqueeContext,
} from './primitives.ts'

export const Marquee = Object.assign(
  Root,
  {
    Root,
    RootProvider,
    Content,
    Edge,
    Item,
    Viewport,
    Context: MarqueeContext,
  },
  { displayName: 'Marquee' },
)

export {
  Content as MarqueeContent,
  type ContentProps as MarqueeContentProps,
  Edge as MarqueeEdge,
  type EdgeProps as MarqueeEdgeProps,
  Item as MarqueeItem,
  type ItemProps as MarqueeItemProps,
  Root as MarqueeRoot,
  type RootProps as MarqueeRootProps,
  type RootProps as MarqueeProps,
  RootProvider as MarqueeRootProvider,
  type RootProviderProps as MarqueeRootProviderProps,
  Viewport as MarqueeViewport,
  type ViewportProps as MarqueeViewportProps,
} from './primitives.ts'
export { type MarqueeTranslations } from './translations.ts'
