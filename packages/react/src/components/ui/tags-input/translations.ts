import type { Filled } from '#/components/shared/index.ts'

import type { Translations } from './primitives.ts'

/**
 * tags-input 文案表（三级优先：显式 prop > ConfigProvider `tagsInput.translations` > 本表）。
 *
 * 缺省为中文兜底；生产消费由应用层经 ConfigProvider 注入 i18n 词条。
 */
export interface TagsInputTranslations extends Translations {}

/** 内建缺省表（中文） */
export const tagsInputTranslations: Filled<TagsInputTranslations> = {
  /** 清除触发器的 aria-label */
  clearTriggerLabel: '清除',
  /** 删除单个标签按钮的 aria-label */
  deleteTagTriggerLabel: (value) => `删除 ${value}`,
  /** 标签选中的播报 */
  tagSelected: (value) => `${value} 已选中`,
  /** 标签新增的播报 */
  tagAdded: (value) => `${value} 已添加`,
  /** 批量粘贴的播报 */
  tagsPasted: (values) => `已粘贴 ${values.length} 个标签`,
  /** 标签进入编辑态的播报 */
  tagEdited: (value) => `${value} 进入编辑`,
  /** 标签更新完成的播报 */
  tagUpdated: (value) => `${value} 已更新`,
  /** 标签删除完成的播报 */
  tagDeleted: (value) => `${value} 已删除`,
  /** 无标签选中时的播报 */
  noTagsSelected: '未选中任何标签',
  /** 输入框的 aria-label */
  inputLabel: (count) => `添加标签，当前 ${count} 个`,
}
