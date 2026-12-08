import type { Filled } from '#/components/shared/index.ts'

import type { Translations } from './primitives.ts'

/**
 * file-upload 文案表（三级优先：显式 prop > ConfigProvider `fileUpload.translations` > 本表）。
 *
 * 缺省为中文兜底；生产消费由应用层经 ConfigProvider 注入 i18n 词条。
 */
export interface FileUploadTranslations extends Translations {}

/** 内建缺省表（中文） */
export const fileUploadTranslations: Filled<FileUploadTranslations> = {
  /** 拖拽区的 aria-label */
  dropzone: '拖拽文件到此处或点击选择',
  /** 文件预览项的 aria-label */
  itemPreview: (file) => `${file.name} 预览`,
  /** 删除文件按钮的 aria-label */
  deleteFile: (file) => `删除 ${file.name}`,
}
