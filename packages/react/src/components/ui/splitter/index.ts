import { Panel, ResizeTriggerIndicator, Root, RootProvider, SplitterContext } from './primitives.ts'
import { SplitterResizeTrigger } from './splitter-resize-trigger.tsx'
import { SplitterResizeTriggerSeparator } from './splitter-resize-trigger-separator.tsx'

export {
  getSplitterLayout,
  SplitterContext,
  type SplitterContextProps,
  type SplitterExpandCollapseDetails,
  type SplitterPanelData,
  type SplitterResizeDetails,
  type SplitterResizeEndDetails,
  type UseSplitterContext,
  type UseSplitterProps,
  type UseSplitterReturn,
  useSplitter,
  useSplitterContext,
} from './primitives.ts'

export const Splitter = Object.assign(
  Root,
  {
    Root,
    RootProvider,
    Panel,
    ResizeTrigger: SplitterResizeTrigger,
    ResizeTriggerIndicator,
    ResizeTriggerSeparator: SplitterResizeTriggerSeparator,
    Context: SplitterContext,
  },
  { displayName: 'Splitter' },
)

export {
  Panel as SplitterPanel,
  type PanelProps as SplitterPanelProps,
  ResizeTriggerIndicator as SplitterResizeTriggerIndicator,
  type ResizeTriggerIndicatorProps as SplitterResizeTriggerIndicatorProps,
  Root as SplitterRoot,
  type RootProps as SplitterRootProps,
  type RootProps as SplitterProps,
  RootProvider as SplitterRootProvider,
  type RootProviderProps as SplitterRootProviderProps,
} from './primitives.ts'
export { SplitterResizeTrigger, type SplitterResizeTriggerProps } from './splitter-resize-trigger.tsx'
export {
  SplitterResizeTriggerSeparator,
  type SplitterResizeTriggerSeparatorProps,
} from './splitter-resize-trigger-separator.tsx'
