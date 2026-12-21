/**
 * API 段的 part 清单：标题文本与锚 id 的唯一来源（构建期）。
 *
 * 两个消费方必须用同一份规则，否则内容与 ToC 会静默漂移：
 * - `components/api/component-api.astro`：渲染每个 part 的 `###` 标题与表格；
 * - `middlewares/component-api-toc.ts`：把这批标题补进 ToC 与 route headings。
 *
 * 标题规则：主组件（part 名 = 组件 PascalCase 名）→ 组件名（`Select` / `Avatar`）；
 * 独立组件（button 的 `IconButton`，不在 `Object.assign` 装配体内）→ part 名；
 * 其余成员 → `Component.Part`（真正不同的 Root 也是 `Avatar.Root`，同引用 Root 已在
 * 生成物里合进主组件，不出重复 API）。
 *
 * slug 是 kebab-case，对外就是锚点契约（`#select` / `#select-root-provider`）——它和跨页引用、外链绑定，
 * 改动等于破坏链接；标题文本可以改，slug 不能随手动。
 */
import { kebabCase, pascalCase } from '@yaniverse/toolkit'

import type { ComponentDoc, ComponentDocPart } from '#/lib/loaders/components/types.ts'

import { componentFromPageId } from './page-route.ts'

/**
 * 组件 API 段的段落锚 id（跨语言契约）。
 *
 * 由 `plugins/api-section-id.ts` 写到紧邻 `<ComponentApi />` 的 h2 上，
 * 路由中间件靠它认出「这一页有 API 段」，两种语言共用同一个锚点。
 */
export const API_SECTION_ID = 'api-reference'

/** API 段 part 标题的层级（h3）：组件渲染与 ToC 中间件共用 */
export const API_SECTION_LEVEL = 3

/** API 段落标题的层级（h2）：插件用它校验宏的落点 */
export const API_SECTION_PARENT_LEVEL = 2

/** 一个 part 在 API 段里的标题与锚点 */
export interface ApiSection {
  /** catalog part 名（`Avatar` / `Root` / `Image` / `IconButton`） */
  part: string
  /** 标题文本（h3 文本与 ToC 文案同源） */
  title: string
  /** 标题锚 id（kebab-case） */
  slug: string
  /** 渲染元素，来自源码 JSDoc 的 `@element`；有值才在标题行尾挂 badge */
  element?: string
}

function titleOf(component: string, part: ComponentDocPart): string {
  if (part.standalone) return part.name
  const base = pascalCase(component)
  return part.name === base ? part.name : `${base}.${part.name}`
}

/**
 * 变体轴行落在哪个 part：真正不同的 `.Root` 承载轴（Avatar / ItemContent），
 * 其余（同引用 Root 合并进主组件、或本来就没有 Root）由主组件承载。
 */
export function variantAxisHost(doc: ComponentDoc): string {
  return doc.parts.some((part) => part.name === 'Root') ? 'Root' : pascalCase(doc.component)
}

/** 合并后的页面数据 → API 段清单（顺序 = catalog 的 part 顺序） */
export function sectionsOf(doc: ComponentDoc): ApiSection[] {
  return doc.parts.map((part) => {
    const title = titleOf(doc.component, part)
    return {
      part: part.name,
      title,
      slug: kebabCase(title),
      ...(part.element ? { element: part.element } : {}),
    }
  })
}

/** 文档路由 → 组件目录名；非组件页返回 undefined。 */
export function pageComponent(route: { entry: { id: string } }): string | undefined {
  return componentFromPageId(route.entry.id)
}
