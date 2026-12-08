import { ActionTrigger, CloseTrigger, Description, Root, Title, ToastContext } from './primitives.ts'
import { Toast as ToastTarget } from './toast.tsx'
import { ToastIndicator } from './toast-indicator.tsx'
import { ToastProgress } from './toast-progress.tsx'

export {
  type CreateToasterProps,
  type ToastActionOptions,
  ToastContext,
  type ToastContextProps,
  type ToastPlacement,
  type ToastPromiseOptions,
  type ToastStatus,
  type ToastStatusChangeDetails,
  type ToastStoreProps,
  type ToastType,
  type UseToastContext,
  useToastContext,
} from './primitives.ts'
export { type ToastMeta } from './toast.tsx'
export { type CreateToasterReturn, createToaster, Toaster, type ToasterProps, type ToastOptions } from './toaster.tsx'

export const Toast = Object.assign(
  ToastTarget,
  {
    Root,
    ActionTrigger,
    CloseTrigger,
    Description,
    Title,
    Indicator: ToastIndicator,
    Progress: ToastProgress,
    Context: ToastContext,
  },
  { displayName: 'Toast' },
)

export {
  ActionTrigger as ToastActionTrigger,
  type ActionTriggerProps as ToastActionTriggerProps,
  CloseTrigger as ToastCloseTrigger,
  type CloseTriggerProps as ToastCloseTriggerProps,
  Description as ToastDescription,
  type DescriptionProps as ToastDescriptionProps,
  Root as ToastRoot,
  type RootProps as ToastRootProps,
  Title as ToastTitle,
  type TitleProps as ToastTitleProps,
} from './primitives.ts'
export { type ToastProps } from './toast.tsx'
export { ToastIndicator, type ToastIndicatorProps } from './toast-indicator.tsx'
export { ToastProgress, type ToastProgressProps } from './toast-progress.tsx'
