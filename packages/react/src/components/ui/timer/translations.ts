import type { Filled } from '#/components/shared/index.ts'

import type { Translations } from './primitives.ts'

/**
 * timer 文案表（三级优先：显式 prop > ConfigProvider `timer.translations` > 本表）。
 *
 * 缺省为中文兜底；生产消费由应用层经 ConfigProvider 注入 i18n 词条。
 */
export interface TimerTranslations extends Translations {}

/** 内建缺省表（中文） */
export const timerTranslations: Filled<TimerTranslations> = {
  /** 计时区域的读屏文案 */
  areaLabel: (_time, formatted) => `剩余 ${formatted.hours}:${formatted.minutes}:${formatted.seconds}`,
}
