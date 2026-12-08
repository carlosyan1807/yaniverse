/**
 * Chip 文案表（三级优先：显式 prop > ConfigProvider `chip.translations` > 本表）。
 *
 * 缺省为中文默认文案；生产消费由应用层经 ConfigProvider 注入 i18n 词条。
 */
export interface ChipTranslations {
  /** 关闭触发器的 aria-label */
  closeTrigger?: string
}

/** 内建缺省表（中文） */
export const chipTranslations: Required<ChipTranslations> = {
  closeTrigger: '关闭',
}
