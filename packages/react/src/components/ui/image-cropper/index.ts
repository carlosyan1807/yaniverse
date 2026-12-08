import { Grid, Handle, Image, ImageCropperContext, Root, RootProvider, Selection, Viewport } from './primitives.ts'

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
} from './primitives.ts'

export const ImageCropper = Object.assign(
  Root,
  {
    Root,
    RootProvider,
    Grid,
    Handle,
    Image,
    Selection,
    Viewport,
    Context: ImageCropperContext,
  },
  { displayName: 'ImageCropper' },
)

export {
  Grid as ImageCropperGrid,
  type GridProps as ImageCropperGridProps,
  Handle as ImageCropperHandle,
  type HandleProps as ImageCropperHandleProps,
  Image as ImageCropperImage,
  type ImageProps as ImageCropperImageProps,
  Root as ImageCropperRoot,
  type RootProps as ImageCropperRootProps,
  type RootProps as ImageCropperProps,
  RootProvider as ImageCropperRootProvider,
  type RootProviderProps as ImageCropperRootProviderProps,
  Selection as ImageCropperSelection,
  type SelectionProps as ImageCropperSelectionProps,
  Viewport as ImageCropperViewport,
  type ViewportProps as ImageCropperViewportProps,
} from './primitives.ts'
export { type ImageCropperTranslations } from './translations.ts'
