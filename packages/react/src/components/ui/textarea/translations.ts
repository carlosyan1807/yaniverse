/**
 * Textarea 文案表（三级优先：显式 prop > ConfigProvider `textarea.translations` > 本表）。
 *
 * 缺省为中文兜底；生产消费由应用层经 ConfigProvider 注入 i18n 词条。
 */
export interface TextareaTranslations {
  /** 复制触发器的 aria-label */
  copyTrigger?: string
  /**
   * 字数统计文本（函数形态：当前数 + 上限）。
   *
   * @param details.length 当前长度（UTF-16 码元，与原生 `maxLength` 口径一致）
   * @param details.maxLength 展示用上限；未传时只显长度
   */
  count?: (details: { length: number; maxLength?: number | undefined }) => string
}

/** 内建缺省表（中文；count 为 `长度/上限` 格式） */
export const textareaTranslations: Required<TextareaTranslations> = {
  copyTrigger: '复制',
  count: ({ length, maxLength }) => (maxLength != null ? `${length}/${maxLength}` : `${length}`),
}
