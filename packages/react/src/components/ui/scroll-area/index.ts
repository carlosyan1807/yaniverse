import { Content, Corner, RootProvider, ScrollAreaContext, Viewport } from './primitives.ts'
import { ScrollArea as ScrollAreaTarget } from './scroll-area.tsx'
import { ScrollAreaRoot } from './scroll-area-root.tsx'
import { ScrollAreaScrollbar } from './scroll-area-scrollbar.tsx'

export {
  ScrollAreaContext,
  type ScrollAreaContextProps,
  type ScrollAreaElementIds,
  type ScrollAreaScrollbarState,
  type ScrollAreaScrollToDetails,
  type ScrollAreaScrollToEdge,
  type ScrollAreaScrollToEdgeDetails,
  type UseScrollAreaContext,
  type UseScrollAreaProps,
  type UseScrollAreaReturn,
  useScrollArea,
  useScrollAreaContext,
} from './primitives.ts'

export const ScrollArea = Object.assign(
  ScrollAreaTarget,
  {
    Root: ScrollAreaRoot,
    RootProvider,
    Content,
    Corner,
    Scrollbar: ScrollAreaScrollbar,
    Viewport,
    Context: ScrollAreaContext,
  },
  { displayName: 'ScrollArea' },
)

export {
  Content as ScrollAreaContent,
  type ContentProps as ScrollAreaContentProps,
  Corner as ScrollAreaCorner,
  type CornerProps as ScrollAreaCornerProps,
  RootProvider as ScrollAreaRootProvider,
  type RootProviderProps as ScrollAreaRootProviderProps,
  Viewport as ScrollAreaViewport,
  type ViewportProps as ScrollAreaViewportProps,
} from './primitives.ts'
export { type ScrollAreaProps } from './scroll-area.tsx'
export { ScrollAreaRoot, type ScrollAreaRootProps } from './scroll-area-root.tsx'
export { ScrollAreaScrollbar, type ScrollAreaScrollbarProps } from './scroll-area-scrollbar.tsx'
