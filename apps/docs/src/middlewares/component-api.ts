/**
 * Starlight route middleware：为 API 页一次准备页面模型，并补 ToC 与 headings。
 *
 * 触发信号是 `api-reference`——`plugins/api-section-id.ts` 只在页面有 `<ComponentApi>`
 * 时给段落标题设这个 id，所以普通页面完全不加载 catalog/markdown，零成本跳过。
 *
 * 同一份 `ComponentApiPage` 同时用于：
 * - 写入 `locals.componentApiPage`，供 `component-api.astro` / `part-api.astro` 直接渲染；
 * - 将 sections 补进 `route.headings`（供 `heading-ids` 做锚点查重）和 `route.toc`。
 *
 * 任何预期状态缺失都直接报错，不静默跳过或降级。
 */

import { getCollection } from 'astro:content'
import { defineMiddleware } from 'astro:middleware'
import type { MarkdownHeading } from 'astro'

import { API_SECTION_ID, API_SECTION_LEVEL, pageComponent } from '#/lib/api-sections.ts'
import { buildComponentApiPage } from '#/lib/component-api-page.ts'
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

export const onRequest = defineMiddleware(async (context, next) => {
  const route = context.locals.starlightRoute
  if (!route) return next()

  // 没有 API 段标记就完全不碰 catalog/markdown，普通页面零成本。
  if (!route.headings.some((heading) => heading.slug === API_SECTION_ID)) return next()

  const component = pageComponent(route)
  if (!component) {
    throw new Error(`[component-api] 无法从路由 ${route.entry.id} 推导组件目录`)
  }

  const [entry] = await getCollection('markdown', (candidate: { id: string }) => candidate.id === route.entry.id)
  if (!entry) {
    throw new Error(`[component-api] 路由 ${route.entry.id} 缺少 markdown collection 条目`)
  }

  const page = buildComponentApiPage(loadComponentDoc(component, route.lang), entry.data.html)
  context.locals.componentApiPage = page

  const entries: MarkdownHeading[] = page.sections.map((section) => ({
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
