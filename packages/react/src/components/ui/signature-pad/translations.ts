import type { Filled } from '#/components/shared/index.ts'

import type { Translations } from './primitives.ts'

/**
 * signature-pad 文案表（三级优先：显式 prop > ConfigProvider `signaturePad.translations` > 本表）。
 *
 * 缺省为中文兜底；生产消费由应用层经 ConfigProvider 注入 i18n 词条。
 */
export interface SignaturePadTranslations extends Translations {}

/** 内建缺省表（中文） */
export const signaturePadTranslations: Filled<SignaturePadTranslations> = {
  /** 清除签名按钮的 aria-label */
  clearTrigger: '清除签名',
  /** 签名画布的 aria-label */
  control: '签名板',
}
