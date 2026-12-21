/**
 * 站点 Markdown 的 hast 链接白名单（构建期）。
 *
 * 只允许站内锚点、站内路径、http(s) 与 mailto；其他协议（`javascript:`、`data:` 等）
 * 的 `<a>` 降级为其文字。Sätteri 没有 MarkdownIt 的 `validateLink` 开关，这里用
 * hast 插件等价实现。MDX 与 content loader 预渲染的描述文本都经过这个插件；
 * 来源是仓库内的文档与 catalog/overrides（受控输入），这层过滤是纵深防御。
 */

import { isString } from '@yaniverse/toolkit'

import type { HastPlugin } from '#/plugins/types.ts'

// `\/` 后面排除第二个 `/`：`//example.com` 是协议相对 URL，和站内绝对路径不是一回事
const SAFE_LINK = /^(?:#|\/(?!\/)|https?:\/\/|mailto:)/i

/** hast 插件：危险协议的链接不产出 `<a>`，降级为其文字。 */
export function linkSafety(): HastPlugin {
  return {
    name: 'yaniverse-link-safety',
    element: {
      filter: ['a'],
      visit(node, ctx) {
        const href = node.properties?.href
        if (!isString(href) || SAFE_LINK.test(href.trim())) return
        ctx.replaceNode(node, { type: 'text', value: ctx.textContent(node) })
      },
    },
  } satisfies HastPlugin
}
