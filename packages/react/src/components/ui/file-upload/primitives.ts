'use client'

import { FileUpload } from '@ark-ui/react/file-upload'
import type { ComponentProps } from 'react'

import { fileUploadRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext, withTranslations } from '#/components/shared/index.ts'

import { fileUploadTranslations } from './translations.ts'

export {
  FileUploadContext,
  type FileUploadContextProps,
  type FileUploadFileAcceptDetails,
  type FileUploadFileChangeDetails,
  type FileUploadFileError,
  type FileUploadFileMimeType,
  type FileUploadFileRejectDetails,
  type FileUploadFileRejection,
  type FileUploadFileValidateDetails,
  FileUploadHiddenInput as HiddenInput,
  type FileUploadHiddenInputBaseProps,
  type FileUploadHiddenInputProps as HiddenInputProps,
  type UseFileUploadContext,
  type UseFileUploadProps,
  type UseFileUploadReturn,
  useFileUpload,
  useFileUploadContext,
} from '@ark-ui/react/file-upload'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } =
  createStyleContext(fileUploadRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(FileUpload.RootProvider, { styledPart: 'root' })
export const Root = withTranslations(withProvider(FileUpload.Root, 'root'), 'fileUpload', fileUploadTranslations)
/** @element button */
export const ClearTrigger = withContext(FileUpload.ClearTrigger, 'clearTrigger')
/** @element div */
export const Dropzone = withContext(FileUpload.Dropzone, 'dropzone')
/** @element li */
export const Item = withContext(FileUpload.Item, 'item')
/** @element button */
export const ItemDeleteTrigger = withContext(FileUpload.ItemDeleteTrigger, 'itemDeleteTrigger')
/** @element ul */
export const ItemGroup = withContext(FileUpload.ItemGroup, 'itemGroup')
/** @element div */
export const ItemName = withContext(FileUpload.ItemName, 'itemName')
/** @element div */
export const ItemPreview = withContext(FileUpload.ItemPreview, 'itemPreview')
/** @element img */
export const ItemPreviewImage = withContext(FileUpload.ItemPreviewImage, 'itemPreviewImage')
/** @element div */
export const ItemSizeText = withContext(FileUpload.ItemSizeText, 'itemSizeText')
/** @element label */
export const Label = withContext(FileUpload.Label, 'label')
/** @element button */
export const Trigger = withContext(FileUpload.Trigger, 'trigger')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface ClearTriggerProps extends ComponentProps<typeof ClearTrigger> {}
export interface DropzoneProps extends ComponentProps<typeof Dropzone> {}
export interface ItemProps extends ComponentProps<typeof Item> {}
export interface ItemDeleteTriggerProps extends ComponentProps<typeof ItemDeleteTrigger> {}
export interface ItemGroupProps extends ComponentProps<typeof ItemGroup> {}
export interface ItemNameProps extends ComponentProps<typeof ItemName> {}
export interface ItemPreviewProps extends ComponentProps<typeof ItemPreview> {}
export interface ItemPreviewImageProps extends ComponentProps<typeof ItemPreviewImage> {}
export interface ItemSizeTextProps extends ComponentProps<typeof ItemSizeText> {}
export interface LabelProps extends ComponentProps<typeof Label> {}
export interface TriggerProps extends ComponentProps<typeof Trigger> {}

export const partAttrs = createPartAttrs(fileUploadRecipe, 'file-upload')

export type Translations = NonNullable<ComponentProps<typeof FileUpload.Root>['translations']>
