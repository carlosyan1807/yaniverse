/**
 * docs 站内置图标数据（构建期生成，请勿手动编辑）
 *
 * 生成：pnpm --filter @yaniverse/docs gen:icons（来源：design 提取库 + DOCS_ICON_NAMES）
 * 定位：文档站 UI 挂件图标的原始 SVG 数据，供 icons/icon.astro 与 icons/icon.tsx 两个渲染器共用。
 */

/** 图标原始数据（按 iconify 全名索引）。 */
export const iconBodies = {
  'tabler:device-laptop': {
    body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 19h18M5 7a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"/>',
    w: 24,
    h: 24,
  },
  'tabler:language': {
    body: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M9 6.371C9 10.789 6.761 13 4 13m0-6.629h7"/><path d="M5 9c0 2.144 2.252 3.908 6 4m1 7l4-9l4 9m-.9-2h-6.2M6.694 3l.793.582"/></g>',
    w: 24,
    h: 24,
  },
  'tabler:minus': {
    body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14"/>',
    w: 24,
    h: 24,
  },
  'tabler:moon': {
    body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3h.393a7.5 7.5 0 0 0 7.92 12.446A9 9 0 1 1 12 2.992z"/>',
    w: 24,
    h: 24,
  },
  'tabler:sun': {
    body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0m-5 0h1m8-9v1m8 8h1m-9 8v1M5.6 5.6l.7.7m12.1-.7l-.7.7m0 11.4l.7.7m-12.1-.7l-.7.7"/>',
    w: 24,
    h: 24,
  },
} as const
