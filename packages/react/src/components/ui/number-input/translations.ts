import type { Filled } from '#/components/shared/index.ts'

import type { Translations } from './primitives.ts'

/**
 * number-input 文案表（三级优先：显式 prop > ConfigProvider `numberInput.translations` > 本表）。
 *
 * 缺省为中文兜底；生产消费由应用层经 ConfigProvider 注入 i18n 词条。
 */
export interface NumberInputTranslations extends Translations {}

/** 内建缺省表（中文） */
export const numberInputTranslations: Filled<NumberInputTranslations> = {
  /** 输入框的 aria-valuetext */
  valueText: (value) => value,
  /** 增加按钮的 aria-label */
  incrementLabel: '增加',
  /** 减少按钮的 aria-label */
  decrementLabel: '减少',
}
