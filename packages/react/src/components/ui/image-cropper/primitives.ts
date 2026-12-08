'use client'

import { ImageCropper } from '@ark-ui/react/image-cropper'
import type { ComponentProps } from 'react'

import { imageCropperRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext, withTranslations } from '#/components/shared/index.ts'

import { imageCropperTranslations } from './translations.ts'

export {
  ImageCropperContext,
  type ImageCropperContextProps,
  type ImageCropperCropChangeDetails,
  type ImageCropperFlipChangeDetails,
  type ImageCropperFlipState,
  type ImageCropperHandlePosition,
  type ImageCropperRect,
  type ImageCropperRotationChangeDetails,
  type ImageCropperZoomChangeDetails,
  type UseImageCropperContext,
  type UseImageCropperProps,
  type UseImageCropperReturn,
  useImageCropper,
  useImageCropperContext,
} from '@ark-ui/react/image-cropper'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } =
  createStyleContext(imageCropperRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(ImageCropper.RootProvider, { styledPart: 'root' })
/** @element div */
export const Root = withTranslations(withProvider(ImageCropper.Root, 'root'), 'imageCropper', imageCropperTranslations)
/** @element div */
export const Grid = withContext(ImageCropper.Grid, 'grid')
/** @element div */
export const Handle = withContext(ImageCropper.Handle, 'handle')
/** @element img */
export const Image = withContext(ImageCropper.Image, 'image')
/** @element div */
export const Selection = withContext(ImageCropper.Selection, 'selection')
/** @element div */
export const Viewport = withContext(ImageCropper.Viewport, 'viewport')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface GridProps extends ComponentProps<typeof Grid> {}
export interface HandleProps extends ComponentProps<typeof Handle> {}
export interface ImageProps extends ComponentProps<typeof Image> {}
export interface SelectionProps extends ComponentProps<typeof Selection> {}
export interface ViewportProps extends ComponentProps<typeof Viewport> {}

export const partAttrs = createPartAttrs(imageCropperRecipe, 'image-cropper')

export type Translations = NonNullable<ComponentProps<typeof ImageCropper.Root>['translations']>
