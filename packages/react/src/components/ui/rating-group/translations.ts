import type { Filled } from '#/components/shared/index.ts'

import type { Translations } from './primitives.ts'

/**
 * rating-group 文案表（三级优先：显式 prop > ConfigProvider `ratingGroup.translations` > 本表）。
 *
 * 缺省为中文兜底；生产消费由应用层经 ConfigProvider 注入 i18n 词条。
 */
export interface RatingGroupTranslations extends Translations {}

/** 内建缺省表（中文） */
export const ratingGroupTranslations: Filled<RatingGroupTranslations> = {
  /** 单个评分项的 aria-valuetext */
  ratingValueText: (index) => `${index} 星`,
}
