import type { Filled } from '#/components/shared/index.ts'

import type { Translations } from './primitives.ts'

/**
 * floating-panel 文案表（三级优先：显式 prop > ConfigProvider `floatingPanel.translations` > 本表）。
 *
 * 缺省为中文兜底；生产消费由应用层经 ConfigProvider 注入 i18n 词条。
 * 扩展字段（封装层新增、zag 无对应键）在此追加，经 interface 合并进公共类型。
 */
export interface FloatingPanelTranslations extends Translations {
  /** 关闭按钮的 aria-label（zag 硬编码 "Close Window"，无对应键，封装层补齐） */
  closeTriggerLabel?: string
}

/** 内建缺省表（中文） */
export const floatingPanelTranslations: Filled<FloatingPanelTranslations> = {
  /** 最小化按钮的 aria-label */
  minimize: '最小化',
  /** 最大化按钮的 aria-label */
  maximize: '最大化',
  /** 还原按钮的 aria-label */
  restore: '还原',
  closeTriggerLabel: '关闭窗口',
}
