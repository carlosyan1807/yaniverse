'use client'

import { QrCode } from '@ark-ui/react/qr-code'
import type { ComponentProps } from 'react'

import { qrCodeRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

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
} from '@ark-ui/react/qr-code'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(qrCodeRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(QrCode.RootProvider, { styledPart: 'root' })
/** @element div */
export const Root = withProvider(QrCode.Root, 'root')
/** @element button */
export const DownloadTrigger = withContext(QrCode.DownloadTrigger, 'downloadTrigger')
/** @element svg */
export const Frame = withContext(QrCode.Frame, 'frame')
/** @element div */
export const Overlay = withContext(QrCode.Overlay, 'overlay')
/** @element none */
export const Pattern = withContext(QrCode.Pattern, 'pattern')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface DownloadTriggerProps extends ComponentProps<typeof DownloadTrigger> {}
export interface FrameProps extends ComponentProps<typeof Frame> {}
export interface OverlayProps extends ComponentProps<typeof Overlay> {}
export interface PatternProps extends ComponentProps<typeof Pattern> {}

export const partAttrs = createPartAttrs(qrCodeRecipe, 'qr-code')
