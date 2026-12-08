import { DialogContent } from './dialog-content.tsx'
import { CloseTrigger, Description, DialogContext, Root, RootProvider, Title, Trigger } from './primitives.ts'

export {
  DialogContext,
  type DialogContextProps,
  type DialogFocusOutsideEvent,
  type DialogInteractOutsideEvent,
  type DialogOpenChangeDetails,
  type DialogPointerDownOutsideEvent,
  type DialogTriggerValueChangeDetails,
  type UseDialogContext,
  type UseDialogProps,
  type UseDialogReturn,
  useDialog,
  useDialogContext,
} from './primitives.ts'

export const Dialog = Object.assign(
  Root,
  {
    Root,
    RootProvider,
    CloseTrigger,
    Content: DialogContent,
    Description,
    Title,
    Trigger,
    Context: DialogContext,
  },
  { displayName: 'Dialog' },
)

export { DialogContent, type DialogContentProps } from './dialog-content.tsx'
export {
  CloseTrigger as DialogCloseTrigger,
  type CloseTriggerProps as DialogCloseTriggerProps,
  Description as DialogDescription,
  type DescriptionProps as DialogDescriptionProps,
  Root as DialogRoot,
  type RootProps as DialogRootProps,
  type RootProps as DialogProps,
  RootProvider as DialogRootProvider,
  type RootProviderProps as DialogRootProviderProps,
  Title as DialogTitle,
  type TitleProps as DialogTitleProps,
  Trigger as DialogTrigger,
  type TriggerProps as DialogTriggerProps,
} from './primitives.ts'
