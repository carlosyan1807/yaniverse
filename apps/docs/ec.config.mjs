import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { defineEcConfig } from '@astrojs/starlight/expressive-code'
import { pluginCollapsibleSections, pluginCollapsibleSectionsTexts } from '@expressive-code/plugin-collapsible-sections'
import { pluginLineNumbers } from '@expressive-code/plugin-line-numbers'
import { pluginCodeblocks } from 'starlight-codeblocks/expressive-code'

/**
 * 折叠区的摘要文案。
 *
 * EC 插件词条是模块级单例（`pluginCollapsibleSectionsTexts`），没有 i18n 入口：
 * Starlight 的 i18n 桥只覆盖 copyButton 两个键，`content/i18n` 的词条到不了 EC。
 * 所以文案值从 i18n 文件读，在这里转交给插件，保持文案的单一事实源。
 *
 * locale 传两位语言码：EC 会把页面的 `zh-CN` 归一成 `zh` 再匹配，`en` 页落到默认文案。
 */
// 两语都显式覆盖：中文页本就该用中文；英文页也显式给值，不依赖插件默认文案。
// EC 会把本文件打包进 dist 后再加载，此时 import.meta.url 指向产物目录（src/ 不存在）；
// 用 cwd 解析——文档站命令都由 pnpm --filter 在 apps/docs 下执行。
const i18nDir = resolve(process.cwd(), 'src/content/i18n')
for (const [locale, file] of [
  ['zh', 'zh-CN.json'],
  ['en', 'en.json'],
]) {
  const i18n = JSON.parse(readFileSync(resolve(i18nDir, file), 'utf-8'))
  pluginCollapsibleSectionsTexts.overrideTexts(locale, {
    collapsedLines: i18n['expressiveCode.collapsedLines'],
  })
}

/**
 * Expressive Code 配置。
 *
 * 主题（themes）在 `astro.config.ts` 的 `starlight({ expressiveCode })` 里声明——
 * 那是站点主题的唯一来源；这里只放必须在 ec.config.mjs 注册的插件与样式覆盖。
 */
export default defineEcConfig({
  plugins: [
    pluginLineNumbers(),
    pluginCollapsibleSections(),
    pluginCodeblocks({ hiddenLines: false, permalinks: false }),
  ],
  defaultProps: { collapseStyle: 'collapsible-auto' },
  styleOverrides: {
    collapsibleSections: {
      closedBackgroundColor: 'var(--color-ui)',
      closedTextColor: 'var(--sl-color-gray-1)',
      openBackgroundColorCollapsible: 'var(--sl-color-gray-6)',
    },
    lineNumbers: {
      foreground: 'var(--sl-color-gray-4)',
      highlightForeground: 'var(--sl-color-text)',
    },
    codeblocks: {
      popoverBackground: 'var(--color-ui)',
      popoverForeground: 'var(--color-ink)',
      popoverBorder: 'var(--color-seam)',
    },
    codeblocksAnnotations: {
      markerBackground: 'var(--color-info-seam)',
      markerHoverBackground: 'var(--color-info-edge)',
      markerForeground: 'var(--color-info-ink)',
    },
  },
})
