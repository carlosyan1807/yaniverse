/**
 * API 段标题的锚 id（Sätteri hast 插件，构建期运行）。
 *
 * 约定：`<ComponentApi />` 前面紧挨着这一节的 `##` 标题。插件把该标题的 id 固定成
 * `api-reference`——两种语言共用同一个锚点，ToC 中间件也不必去猜标题文案
 * （标题写「API 参考」还是「接口」都无所谓，位置才是契约）。
 *
 * 只做「打 id」一件事：标题文本仍是 mdx 手写的，part 标题与表格由组件渲染。
 * 找不到前置标题、标题不是 h2、一页出现多个宏，都直接报错，不做兜底猜测。
 */
import { API_SECTION_ID, API_SECTION_PARENT_LEVEL } from '#/lib/api-sections.ts'

import type { HastNode, HastPlugin } from './types.ts'

const HEADING = /^h[1-6]$/
const SEEN = 'yaniverse:api-section:seen'
const EXPECTED = 'yaniverse:api-section:expected'

export function apiSectionId(): HastPlugin {
  return {
    name: 'yaniverse-api-section-id',
    before(_root, ctx) {
      // 宏是块级元素；行首匹配用来兜住「插件匹配不到节点」的静默失败。
      if (/^<ComponentApi[\s/>]/m.test(ctx.source)) ctx.data[EXPECTED] = true
    },
    after(_root, ctx) {
      if (ctx.data[EXPECTED] && !ctx.data[SEEN]) {
        throw new Error('[component-api] mdx 里有块级 <ComponentApi>，但插件没匹配到节点（检查组件名大小写）')
      }
    },
    mdxJsxFlowElement: {
      filter: ['ComponentApi'],
      visit(node, ctx) {
        if (ctx.data[SEEN]) {
          throw new Error(`[component-api] ${ctx.fileURL?.pathname ?? ''} 出现了多个 <ComponentApi>，每页只允许一个`)
        }

        const parent = ctx.parent(node)
        const index = ctx.indexOf(node)
        if (!parent || index === undefined) {
          throw new Error('[component-api] 无法定位 <ComponentApi> 的父节点')
        }

        let heading: HastNode | undefined
        for (let i = index - 1; i >= 0; i -= 1) {
          const sibling = parent.children[i]
          if (sibling?.type === 'element' && HEADING.test(sibling.tagName)) {
            heading = sibling
            break
          }
        }

        if (!heading) {
          throw new Error('[component-api] <ComponentApi> 前面缺少段落标题（例如 `## API 参考`）')
        }
        if (heading.type !== 'element' || heading.tagName !== `h${API_SECTION_PARENT_LEVEL}`) {
          throw new Error('[component-api] <ComponentApi> 必须跟在一个 h2 段落标题后面')
        }

        ctx.setProperty(heading, 'id', API_SECTION_ID)
        ctx.data[SEEN] = true
      },
    },
  } satisfies HastPlugin
}
