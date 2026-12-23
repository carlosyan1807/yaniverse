// @ts-check

import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { defineEcConfig } from '@astrojs/starlight/expressive-code'
import { h, select, selectAll } from '@astrojs/starlight/expressive-code/hast'
import { pluginCollapsibleSections, pluginCollapsibleSectionsTexts } from '@expressive-code/plugin-collapsible-sections'
import { pluginLineNumbers } from '@expressive-code/plugin-line-numbers'
import { pluginCodeblocks } from 'starlight-codeblocks/expressive-code'

import { LOCALES } from '#/lib/locales.ts'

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
/** @type {Map<string, string>} */
const collapseHintLabels = new Map()
for (const { lang } of Object.values(LOCALES)) {
  const locale = lang.toLowerCase().split('-')[0] ?? lang.toLowerCase()
  /** @type {Record<string, string>} */
  const i18n = JSON.parse(readFileSync(resolve(i18nDir, `${lang}.json`), 'utf-8'))
  const collapseLabel = i18n['expressiveCode.collapseLines']
  const collapsedLines = i18n['expressiveCode.collapsedLines']
  if (collapseLabel) collapseHintLabels.set(locale, collapseLabel)
  if (collapsedLines) pluginCollapsibleSectionsTexts.overrideTexts(locale, { collapsedLines })
}

/**
 * @typedef {Parameters<typeof defineEcConfig>[0]} StarlightEcOptions
 * @typedef {Exclude<NonNullable<StarlightEcOptions['plugins']>[number], unknown[]>} EcPlugin
 */

/**
 * 折叠区展开后的「收起」提示。
 *
 * EC 展开后会把摘要文案隐藏，只剩图标；这里在渲染阶段往摘要行补一个真实文本节点，
 * 文案仍从站点 i18n 读取，避开伪元素不可复制/读屏拿不到的问题。
 *
 * @returns {EcPlugin}
 */
function pluginCollapseHint() {
  return {
    name: 'Yaniverse collapse hint',
    hooks: {
      postprocessRenderedBlock: ({ renderData, locale }) => {
        const lang = locale.toLowerCase().split('-')[0] ?? 'en'
        const label = collapseHintLabels.get(lang) ?? collapseHintLabels.get('en')
        if (!label) return
        const summaries = [
          ...selectAll('.ec-section.collapsible-start summary', renderData.blockAst),
          ...selectAll('.ec-section.collapsible-end summary', renderData.blockAst),
        ]
        for (const summary of summaries) {
          const code = select('.ec-line .code', summary)
          if (!code) continue
          code.children.push(h('span.ec-collapse-label', label))
        }
      },
    },
  }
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
    pluginCodeblocks({
      hiddenLines: false,
      permalinks: false,
      inlineHighlighting: { defaultLanguage: 'tsx' },
      lineStates: { prefix: false },
    }),
    pluginCollapseHint(),
  ],
  defaultProps: { collapseStyle: 'collapsible-auto', showLineNumbers: false },
  styleOverrides: {
    // Starlight 默认把圆角压成 0；EC 的 pre 外圆角是 borderRadius + borderWidth，
    // 减掉 1px 边框后与 Example/Stage 的 rounded-lg（0.5rem）对齐。
    borderRadius: 'calc(0.5rem - 1px)',
    collapsibleSections: {
      closedBackgroundColor: 'var(--color-ui-hover)',
      closedTextColor: 'var(--color-ink-dim)',
      openBackgroundColorCollapsible: 'var(--color-ui)',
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
