import type { Filled } from '#/components/shared/index.ts'

import type { Translations } from './primitives.ts'

/**
 * navigation-menu 文案表（三级优先：显式 prop > ConfigProvider `navigationMenu.translations` > 本表）。
 *
 * 缺省为中文兜底；生产消费由应用层经 ConfigProvider 注入 i18n 词条。
 */
export interface NavigationMenuTranslations extends Translations {}

/** 内建缺省表（中文） */
export const navigationMenuTranslations: Filled<NavigationMenuTranslations> = {
  /** 导航根的 aria-label */
  rootLabel: '主导航',
}
