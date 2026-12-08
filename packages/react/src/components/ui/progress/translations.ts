import type { Filled } from '#/components/shared/index.ts'

import type { Translations } from './primitives.ts'

/**
 * progress 文案表（三级优先：显式 prop > ConfigProvider `progress.translations` > 本表）。
 *
 * 缺省为中文兜底；生产消费由应用层经 ConfigProvider 注入 i18n 词条。
 */
export interface ProgressTranslations extends Translations {}

/** 内建缺省表（中文） */
export const progressTranslations: Filled<ProgressTranslations> = {
  /** 进度值的读屏文案 */
  value: ({ value, max, percent }) =>
    value == null ? `完成 ${Math.round(percent)}%` : `当前 ${value}，共 ${max}（${Math.round(percent)}%）`,
}
