import type { Filled } from '#/components/shared/index.ts'

import type { Translations } from './primitives.ts'

/**
 * combobox 文案表（三级优先：显式 prop > ConfigProvider `combobox.translations` > 本表）。
 *
 * 缺省为中文兜底；生产消费由应用层经 ConfigProvider 注入 i18n 词条。
 */
export interface ComboboxTranslations extends Translations {}

/** 内建缺省表（中文） */
export const comboboxTranslations: Filled<ComboboxTranslations> = {
  /** 展开触发器的 aria-label */
  triggerLabel: '展开选项',
  /** 清除触发器的 aria-label */
  clearTriggerLabel: '清除',
  /** 结果数量播报（返回空串即静音） */
  resultsCount: (count) => `共 ${count} 条结果`,
  /** 无结果播报（返回空串即静音） */
  noResults: '无匹配结果',
  /** 加载中播报（返回空串即静音） */
  loading: '加载中…',
  /** 高亮项播报；选中项追加状态 */
  highlightedItem: ({ label, selected }) => (selected ? `${label}，已选中` : label),
}
