import { DownloadTrigger, Frame, Overlay, Pattern, QrCodeContext, Root, RootProvider } from './primitives.ts'

export {
  QrCodeContext,
  type QrCodeContextProps,
  type QrCodeGenerateOptions,
  type QrCodeGenerateResult,
  type QrCodeValueChangeDetails,
  type UseQrCodeContext,
  type UseQrCodeProps,
  type UseQrCodeReturn,
  useQrCode,
  useQrCodeContext,
} from './primitives.ts'

export const QrCode = Object.assign(
  Root,
  {
    Root,
    RootProvider,
    DownloadTrigger,
    Frame,
    Overlay,
    Pattern,
    Context: QrCodeContext,
  },
  { displayName: 'QrCode' },
)

export {
  DownloadTrigger as QrCodeDownloadTrigger,
  type DownloadTriggerProps as QrCodeDownloadTriggerProps,
  Frame as QrCodeFrame,
  type FrameProps as QrCodeFrameProps,
  Overlay as QrCodeOverlay,
  type OverlayProps as QrCodeOverlayProps,
  Pattern as QrCodePattern,
  type PatternProps as QrCodePatternProps,
  Root as QrCodeRoot,
  type RootProps as QrCodeRootProps,
  type RootProps as QrCodeProps,
  RootProvider as QrCodeRootProvider,
  type RootProviderProps as QrCodeRootProviderProps,
} from './primitives.ts'
