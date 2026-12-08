import type { Filled } from '#/components/shared/index.ts'

import type { Translations } from './primitives.ts'

/**
 * tree-view 文案表（三级优先：显式 prop > ConfigProvider `treeView.translations` > 本表）。
 *
 * 缺省为中文兜底；生产消费由应用层经 ConfigProvider 注入 i18n 词条。
 */
export interface TreeViewTranslations extends Translations {}

/** 内建缺省表（中文） */
export const treeViewTranslations: Filled<TreeViewTranslations> = {
  /** 树形列表的 aria-label */
  treeLabel: '树形列表',
  /** 重命名输入框的 aria-label */
  renameInputLabel: '重命名',
}
