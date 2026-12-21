/**
 * route middleware：把组件渲染的 API 段标题补进 ToC 与 route headings。
 *
 * 背景：`component-api.astro` 在渲染期输出 `###`，它们不是 Markdown 标题，Starlight
 * 既不会放进 `toc`，也不会放进 `headings`。这里用 `sectionsOf()`（与组件同一份数据）
 * 把同一批条目补回去：
 * - `headings`：让 `heading-ids` 的锚点查重覆盖到这些 id（数组顺序上本中间件必须在前）；
 * - `toc`：挂到 `api-reference` 段落条目下面，并尊重页面的 min/maxHeadingLevel 设置。
 *
 * 触发信号是 `api-reference`——`plugins/api-section-id.ts` 只在页面有 `<ComponentApi>`
 * 时给段落标题设这个 id，所以这里不需要扫 mdx 源文本，也不猜标题文案。
 */

import { defineMiddleware } from 'astro:middleware'
import type { MarkdownHeading } from 'astro'

import { API_SECTION_ID, API_SECTION_LEVEL, pageComponent, sectionsOf } from '#/lib/api-sections.ts'
import { loadComponentDoc } from '#/lib/loaders/components/loader.ts'

/** `TocItem` 的结构镜像（Starlight 没把类型从包入口导出） */
interface TocItemLike {
  depth: number
  slug: string
  text: string
  children: TocItemLike[]
}

function findTocItem(items: readonly TocItemLike[], slug: string): TocItemLike | undefined {
  for (const item of items) {
    if (item.slug === slug) return item
    const nested = findTocItem(item.children, slug)
    if (nested) return nested
  }
  return undefined
}

export const onRequest = defineMiddleware((context, next) => {
  const route = context.locals.starlightRoute
  if (!route) return next()

  // 没有 API 段标记就完全不碰 toc/headings，普通页面零成本。
  if (!route.headings.some((heading) => heading.slug === API_SECTION_ID)) return next()

  const component = pageComponent(route)
  if (!component) {
    throw new Error(`[component-api] 无法从路由 ${route.entry.id} 推导组件目录`)
  }

  const sections = sectionsOf(loadComponentDoc(component, route.lang))
  const entries: MarkdownHeading[] = sections.map((section) => ({
    depth: API_SECTION_LEVEL,
    slug: section.slug,
    text: section.title,
  }))

  // 组件渲染的 h3 不在 markdown headings 里：补进去，锚点查重才看得见它们。
  route.headings.push(...entries)

  // ToC 可能被 frontmatter 关掉；这时只做查重。
  const toc = route.toc
  if (!toc) return next()

  const apiItem = findTocItem(toc.items, API_SECTION_ID)
  if (apiItem && toc.minHeadingLevel <= API_SECTION_LEVEL && toc.maxHeadingLevel >= API_SECTION_LEVEL) {
    apiItem.children.push(...entries.map((entry) => ({ ...entry, children: [] })))
  }

  return next()
})
