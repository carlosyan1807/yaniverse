import { FloatingPanelCloseTrigger } from './floating-panel-close-trigger.tsx'
import { FloatingPanelContent } from './floating-panel-content.tsx'
import {
  Body,
  Control,
  DragTrigger,
  FloatingPanelContext,
  Header,
  ResizeTrigger,
  Root,
  RootProvider,
  StageTrigger,
  Title,
  Trigger,
} from './primitives.ts'

export {
  type FloatingPanelAnchorPositionDetails,
  FloatingPanelContext,
  type FloatingPanelContextProps,
  type FloatingPanelElementIds,
  type FloatingPanelOpenChangeDetails,
  type FloatingPanelPoint,
  type FloatingPanelPositionChangeDetails,
  type FloatingPanelResizeTriggerAxis,
  type FloatingPanelSize,
  type FloatingPanelSizeChangeDetails,
  type FloatingPanelStage,
  type FloatingPanelStageChangeDetails,
  type UseFloatingPanelContext,
  type UseFloatingPanelProps,
  type UseFloatingPanelReturn,
  useFloatingPanel,
  useFloatingPanelContext,
} from './primitives.ts'

export const FloatingPanel = Object.assign(
  Root,
  {
    Root,
    RootProvider,
    Body,
    CloseTrigger: FloatingPanelCloseTrigger,
    Content: FloatingPanelContent,
    Control,
    DragTrigger,
    Header,
    ResizeTrigger,
    StageTrigger,
    Title,
    Trigger,
    Context: FloatingPanelContext,
  },
  { displayName: 'FloatingPanel' },
)

export { FloatingPanelCloseTrigger, type FloatingPanelCloseTriggerProps } from './floating-panel-close-trigger.tsx'
export { FloatingPanelContent, type FloatingPanelContentProps } from './floating-panel-content.tsx'
export {
  Body as FloatingPanelBody,
  type BodyProps as FloatingPanelBodyProps,
  Control as FloatingPanelControl,
  type ControlProps as FloatingPanelControlProps,
  DragTrigger as FloatingPanelDragTrigger,
  type DragTriggerProps as FloatingPanelDragTriggerProps,
  Header as FloatingPanelHeader,
  type HeaderProps as FloatingPanelHeaderProps,
  ResizeTrigger as FloatingPanelResizeTrigger,
  type ResizeTriggerProps as FloatingPanelResizeTriggerProps,
  Root as FloatingPanelRoot,
  type RootProps as FloatingPanelRootProps,
  type RootProps as FloatingPanelProps,
  RootProvider as FloatingPanelRootProvider,
  type RootProviderProps as FloatingPanelRootProviderProps,
  StageTrigger as FloatingPanelStageTrigger,
  type StageTriggerProps as FloatingPanelStageTriggerProps,
  Title as FloatingPanelTitle,
  type TitleProps as FloatingPanelTitleProps,
  Trigger as FloatingPanelTrigger,
  type TriggerProps as FloatingPanelTriggerProps,
} from './primitives.ts'
export { type FloatingPanelTranslations } from './translations.ts'
