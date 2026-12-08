import type { Filled } from '#/components/shared/index.ts'

import type { Translations } from './primitives.ts'

/**
 * 分页文案表（三级优先：显式 prop > ConfigProvider `pagination.translations` > 本表）。
 *
 * 缺省为中文兜底；生产消费由应用层经 ConfigProvider 注入 i18n 词条。
 * 扩展字段（封装层新增、zag 无对应键）在此追加，经 interface 合并进公共类型。
 */
export interface PaginationTranslations extends Translations {}

/** 内建缺省表（中文） */
export const paginationTranslations: Filled<PaginationTranslations> = {
  rootLabel: '分页',
  firstTriggerLabel: '第一页',
  prevTriggerLabel: '上一页',
  nextTriggerLabel: '下一页',
  lastTriggerLabel: '最后一页',
  itemLabel: ({ page, totalPages }) => `第 ${page} 页 共 ${totalPages} 页`,
}
