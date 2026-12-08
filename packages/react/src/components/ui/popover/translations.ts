import type { Filled } from '#/components/shared/index.ts'

import type { Translations } from './primitives.ts'

/**
 * popover 文案表（三级优先：显式 prop > ConfigProvider `popover.translations` > 本表）。
 *
 * 缺省为中文兜底；生产消费由应用层经 ConfigProvider 注入 i18n 词条。
 */
export interface PopoverTranslations extends Translations {}

/** 内建缺省表（中文） */
export const popoverTranslations: Filled<PopoverTranslations> = {
  /** 关闭按钮的 aria-label */
  closeTriggerLabel: '关闭',
}
