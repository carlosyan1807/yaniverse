/**
 * 文档页 id → 组件目录名。
 *
 * 页面 id 形如 `zh-cn/react/components/select`；取 `components` 后的第一段，
 * 而不是最后一段——嵌套页（`react/components/select/subpage`）
 * 的最后一段是子页名，不是组件名。
 */
export function componentFromPageId(pageId: string): string | undefined {
  const segments = pageId.split('/')
  const componentsIndex = segments.indexOf('components')
  if (componentsIndex === -1) return undefined
  return segments[componentsIndex + 1]
}

/** 组件文档页的 content collection entry id；与 `componentFromPageId` 共用页面 id 约定。 */
export function componentPageId(localeKey: string, component: string, framework = 'react'): string {
  return `${localeKey}/${framework}/components/${component}`
}
