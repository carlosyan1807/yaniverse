import { defineEcConfig } from '@astrojs/starlight/expressive-code'
import { pluginCollapsibleSections, pluginCollapsibleSectionsTexts } from '@expressive-code/plugin-collapsible-sections'
import { pluginLineNumbers } from '@expressive-code/plugin-line-numbers'
import { pluginCodeblocks } from 'starlight-codeblocks/expressive-code'

/**
 * 折叠区的摘要文案。
 *
 * Starlight 的 i18n 桥只覆盖 frames 插件的三个词条（复制按钮、终端标题），
 * `pluginCollapsibleSectionsTexts` 它一次都没碰，所以走不了 `content/i18n/*.json`。
 * 插件把这个文案集合导出成模块级单例，直接改就是了。
 *
 * locale 传两位语言码：EC 会把页面的 `zh-CN` 归一成 `zh` 再匹配，`en` 页落到默认文案。
 */
pluginCollapsibleSectionsTexts.overrideTexts('zh', { collapsedLines: '{lineCount} 行已折叠' })

/**
 * Expressive Code 配置。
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
  },
})
