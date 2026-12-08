import { ClearTrigger, Control, Guide, Label, Root, RootProvider, Segment, SignaturePadContext } from './primitives.ts'

export {
  SignaturePadContext,
  type SignaturePadContextProps,
  type SignaturePadDrawDetails,
  type SignaturePadDrawEndDetails,
  type SignaturePadDrawingOptions,
  type UseSignaturePadContext,
  type UseSignaturePadProps,
  type UseSignaturePadReturn,
  useSignaturePad,
  useSignaturePadContext,
} from './primitives.ts'

export const SignaturePad = Object.assign(
  Root,
  {
    Root,
    RootProvider,
    ClearTrigger,
    Control,
    Guide,
    Label,
    Segment,
    Context: SignaturePadContext,
  },
  { displayName: 'SignaturePad' },
)

export {
  ClearTrigger as SignaturePadClearTrigger,
  type ClearTriggerProps as SignaturePadClearTriggerProps,
  Control as SignaturePadControl,
  type ControlProps as SignaturePadControlProps,
  Guide as SignaturePadGuide,
  type GuideProps as SignaturePadGuideProps,
  Label as SignaturePadLabel,
  type LabelProps as SignaturePadLabelProps,
  Root as SignaturePadRoot,
  type RootProps as SignaturePadRootProps,
  type RootProps as SignaturePadProps,
  RootProvider as SignaturePadRootProvider,
  type RootProviderProps as SignaturePadRootProviderProps,
  Segment as SignaturePadSegment,
  type SegmentProps as SignaturePadSegmentProps,
} from './primitives.ts'
export { type SignaturePadTranslations } from './translations.ts'
