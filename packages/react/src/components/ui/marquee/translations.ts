import type { Filled } from '#/components/shared/index.ts'

import type { Translations } from './primitives.ts'

/**
 * marquee 文案表（三级优先：显式 prop > ConfigProvider `marquee.translations` > 本表）。
 *
 * 缺省为中文兜底；生产消费由应用层经 ConfigProvider 注入 i18n 词条。
 */
export interface MarqueeTranslations extends Translations {}

/** 内建缺省表（中文） */
export const marqueeTranslations: Filled<MarqueeTranslations> = {
  /** 滚动区域的 aria-label（描述被滚动的内容） */
  root: '滚动内容',
}
