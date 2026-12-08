import type { Filled } from '#/components/shared/index.ts'

import type { Translations } from './primitives.ts'

/**
 * editable 文案表（三级优先：显式 prop > ConfigProvider `editable.translations` > 本表）。
 *
 * 缺省为中文兜底；生产消费由应用层经 ConfigProvider 注入 i18n 词条。
 */
export interface EditableTranslations extends Translations {}

/** 内建缺省表（中文） */
export const editableTranslations: Filled<EditableTranslations> = {
  /** 进入编辑态的触发器 aria-label */
  edit: '编辑',
  /** 确认按钮的 aria-label */
  submit: '确认',
  /** 取消按钮的 aria-label */
  cancel: '取消',
  /** 编辑输入框的 aria-label */
  input: '编辑内容',
}
