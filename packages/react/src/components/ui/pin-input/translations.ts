import type { Filled } from '#/components/shared/index.ts'

import type { Translations } from './primitives.ts'

/**
 * pin-input 文案表（三级优先：显式 prop > ConfigProvider `pinInput.translations` > 本表）。
 *
 * 缺省为中文兜底；生产消费由应用层经 ConfigProvider 注入 i18n 词条。
 */
export interface PinInputTranslations extends Translations {}

/** 内建缺省表（中文） */
export const pinInputTranslations: Filled<PinInputTranslations> = {
  /** 单个输入格的 aria-label */
  inputLabel: (index, length) => `第 ${index + 1} 位，共 ${length} 位`,
}
