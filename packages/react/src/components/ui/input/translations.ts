/**
 * Input 文案表（三级优先：显式 prop > ConfigProvider `input.translations` > 本表）。
 *
 * 缺省为中文兜底；生产消费由应用层经 ConfigProvider 注入 i18n 词条。
 */
export interface InputTranslations {
  /** 清空触发器的 aria-label */
  clearTrigger?: string
  /** 复制触发器的 aria-label */
  copyTrigger?: string
  count?: (details: { length: number; maxLength?: number | undefined }) => string
}

/** 内建缺省表（中文） */
export const inputTranslations: Required<InputTranslations> = {
  clearTrigger: '清除',
  copyTrigger: '复制',
  count: ({ length, maxLength }) => (maxLength != null ? `${length}/${maxLength}` : `${length}`),
}
