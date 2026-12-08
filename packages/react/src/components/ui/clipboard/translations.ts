import type { Filled } from '#/components/shared/index.ts'

import type { Translations } from './primitives.ts'

/**
 * clipboard 文案表（三级优先：显式 prop > ConfigProvider `clipboard.translations` > 本表）。
 *
 * 缺省为中文兜底；生产消费由应用层经 ConfigProvider 注入 i18n 词条。
 */
export interface ClipboardTranslations extends Translations {}

/** 内建缺省表（中文） */
export const clipboardTranslations: Filled<ClipboardTranslations> = {
  /** 复制触发器的 aria-label（按复制状态切换） */
  triggerLabel: (copied) => (copied ? '已复制' : '复制'),
}
