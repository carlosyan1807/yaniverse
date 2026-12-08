import type { Filled } from '#/components/shared/index.ts'

import type { Translations } from './primitives.ts'

/**
 * password-input 文案表（三级优先：显式 prop > ConfigProvider `passwordInput.translations` > 本表）。
 *
 * 缺省为中文兜底；生产消费由应用层经 ConfigProvider 注入 i18n 词条。
 */
export interface PasswordInputTranslations extends Translations {}

/** 内建缺省表（中文） */
export const passwordInputTranslations: Filled<PasswordInputTranslations> = {
  /** 可见性切换按钮的 aria-label（按可见状态切换） */
  visibilityTrigger: (visible) => (visible ? '隐藏密码' : '显示密码'),
}
