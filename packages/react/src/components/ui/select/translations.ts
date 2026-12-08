import type { Filled } from '#/components/shared/index.ts'

import type { Translations } from './primitives.ts'

/**
 * select 文案表（三级优先：显式 prop > ConfigProvider `select.translations` > 本表）。
 *
 * 缺省为中文默认文案；生产消费由应用层经 ConfigProvider 注入 i18n 词条。
 */
export interface SelectTranslations extends Translations {}

/** 内建缺省表（中文） */
export const selectTranslations: Filled<SelectTranslations> = {
  /** 清除触发器的 aria-label */
  clearTriggerLabel: '清除',
}
