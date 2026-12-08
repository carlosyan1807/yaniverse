import type { Filled } from '#/components/shared/index.ts'

import type { Translations } from './primitives.ts'

/** tabs 文案表（三级优先：显式 prop > ConfigProvider `tabs.translations` > 本表） */
export interface TabsTranslations extends Translations {}

/** 内建缺省表（中文） */
export const tabsTranslations: Filled<TabsTranslations> = {
  /** 标签列表的 aria-label */
  listLabel: '标签页列表',
}
