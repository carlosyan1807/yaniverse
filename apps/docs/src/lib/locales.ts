/**
 * 文档站 locale 单一源：Starlight 配置、i18n 文件与构建前检查共用。
 *
 * `lang` 是 BCP 47 语言标签（`zh-CN`），同时决定 `src/content/i18n/<lang>.json` 的
 * 文件名；`locales` 的键是 Starlight 的 locale key（`zh-cn`），负责内容目录与 URL 前缀。
 */
export const LOCALES = {
  en: {
    label: 'English',
    lang: 'en',
  },
  'zh-cn': {
    label: '简体中文',
    lang: 'zh-CN',
  },
} as const

export const DEFAULT_LOCALE: keyof typeof LOCALES = 'en'
