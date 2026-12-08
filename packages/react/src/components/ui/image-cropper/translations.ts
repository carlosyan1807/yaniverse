import type { Filled } from '#/components/shared/index.ts'

import type { Translations } from './primitives.ts'

/**
 * image-cropper 文案表（三级优先：显式 prop > ConfigProvider `imageCropper.translations` > 本表）。
 *
 * 缺省为中文兜底；生产消费由应用层经 ConfigProvider 注入 i18n 词条。
 */
export interface ImageCropperTranslations extends Translations {}

/** 内建缺省表（中文） */
export const imageCropperTranslations: Filled<ImageCropperTranslations> = {
  /** 裁剪根容器的 aria-label */
  rootLabel: '图片裁剪',
  /** 裁剪根容器的 role 描述 */
  rootRoleDescription: '图片裁剪区域',
  /** 预览加载中的提示 */
  previewLoading: '预览加载中…',
  /** 预览区的描述（缩放/旋转数值） */
  previewDescription: ({ zoom, rotation }) =>
    `缩放 ${Math.round((zoom ?? 1) * 100)}%，旋转 ${Math.round(rotation ?? 0)}°`,
  /** 选区手柄的 aria-label */
  selectionLabel: ({ shape }) => `${shape === 'circle' ? '圆形' : '矩形'}选区`,
  /** 选区容器的 role 描述 */
  selectionRoleDescription: '裁剪选区',
  /** 选区操作说明（读屏首次聚焦播报） */
  selectionInstructions: '拖拽调整选区，滚轮缩放',
  /** 选区的 aria-valuetext（位置与尺寸） */
  selectionValueText: ({ x, y, width, height, shape }) =>
    `${shape === 'circle' ? '圆形' : '矩形'}选区：x ${Math.round(x)}，y ${Math.round(y)}，宽 ${Math.round(width)}，高 ${Math.round(height)}`,
}
