/**
 * Breadcrumb 文案表（三级优先：显式 prop > ConfigProvider `breadcrumb.translations` > 本表）。
 *
 * 缺省为中文兜底；生产消费由应用层经 ConfigProvider 注入 i18n 词条。
 */
export interface BreadcrumbTranslations {
  /** 根节点（nav）的 aria-label */
  rootLabel?: string
  /** 省略按钮的 aria-label（过深折叠的 `...` 菜单触发器） */
  ellipsisLabel?: string
}

/** 内建缺省表（中文） */
export const breadcrumbTranslations: Required<BreadcrumbTranslations> = {
  rootLabel: '面包屑',
  ellipsisLabel: '更多导航',
}
