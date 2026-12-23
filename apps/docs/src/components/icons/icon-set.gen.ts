/**
 * docs 站内置图标数据（构建期生成，请勿手动编辑）
 *
 * 生成：pnpm --filter @yaniverse/docs gen icons（来源：design 提取库 + DOCS_ICON_NAMES）
 * 定位：文档站 UI 挂件图标的原始 SVG 数据，供 icons/icon.astro 渲染。
 */

/** 图标原始数据（按 iconify 全名索引）。 */
export const iconBodies = {
  'tabler:minus': {
    body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14"/>',
    w: 24,
    h: 24,
  },
} as const
