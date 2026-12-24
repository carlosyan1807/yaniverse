/**
 * 组件 API 页的页面级视图模型。
 *
 * middleware 从合并后的 `ComponentDoc` 与预渲染 Markdown HTML 一次组装该模型；
 * `component-api.astro` / `part-api.astro` 只消费结果，不再知道 doc/HTML 来源与拼装规则。
 */
import { sectionsOf, variantAxisHost } from '#/lib/api-sections.ts'
import {
  dataAttrDescriptionKey,
  partDescriptionKey,
  propDescriptionKey,
  variantDescriptionKey,
} from '#/lib/collections/markdown/component-keys.ts'
import type { MarkdownHtmlMap } from '#/lib/collections/markdown/types.ts'
import { isUtilityProp } from '#/lib/loaders/components/constants.ts'
import type { ComponentDoc, ComponentProp, ComponentVariantAxis } from '#/lib/loaders/components/types.ts'
import { compareText } from '#/lib/order.ts'

/** props 表的一行：变体轴与普通 prop 已归一为同一种展示形态 */
export interface ComponentApiRow {
  name: string
  optional: boolean
  /** recipe 变体轴行（带 info 提示） */
  isRecipeAxis?: true
  since?: string
  deprecated?: string
  defaultValue?: string
  type: string
  /** 预渲染的描述 HTML */
  description: string
}

/** data 属性表的一行 */
export interface ComponentApiDataAttrRow {
  /** 已格式化为 CSS 属性选择器的展示名，例如 `[data-state]` */
  displayName: string
  /** 预渲染的描述 HTML */
  description: string
}

/** 一个 part 在 API 段的全部渲染数据 */
export interface ComponentApiSection {
  part: string
  title: string
  slug: string
  element?: string
  /** part 级预渲染描述 HTML */
  description: string
  primaryRows: ComponentApiRow[]
  utilityRows: ComponentApiRow[]
  dataAttrs: ComponentApiDataAttrRow[]
}

/** 当前页面的组件 API 视图模型（由 middleware 写入 `Astro.locals.componentApiPage`） */
export interface ComponentApiPage {
  component: string
  sections: ComponentApiSection[]
}

interface SortableRow {
  row: ComponentApiRow
  required: boolean
  sortName: string
}

function toPropRow(html: MarkdownHtmlMap, partName: string, prop: ComponentProp): ComponentApiRow {
  return {
    name: prop.name,
    optional: prop.optional,
    ...(prop.since ? { since: prop.since } : {}),
    ...(prop.deprecated ? { deprecated: prop.deprecated } : {}),
    ...(prop.defaultValue !== undefined ? { defaultValue: prop.defaultValue } : {}),
    type: prop.type,
    description: html[propDescriptionKey(partName, prop.name)] ?? '',
  }
}

function toAxisRow(html: MarkdownHtmlMap, axis: ComponentVariantAxis): ComponentApiRow {
  return {
    name: axis.axis,
    optional: true,
    isRecipeAxis: true,
    ...(axis.defaultValue !== undefined ? { defaultValue: axis.defaultValue } : {}),
    type: axis.type,
    description: html[variantDescriptionKey(axis.axis)] ?? '',
  }
}

/**
 * 合并后的组件 doc + Markdown HTML 映射 → 可直接渲染的页面模型。
 *
 * 必填 props 置顶；其余 props 与变体轴按名字混排，读者先看必填项，再按名字找其余项。
 */
export function buildComponentApiPage(doc: ComponentDoc, html: MarkdownHtmlMap): ComponentApiPage {
  if (doc.parts.length === 0) {
    throw new Error(
      `[component-api] catalog 里没有「${doc.component}」的 parts，先跑 pnpm --filter @yaniverse/docs gen`,
    )
  }

  const sections = sectionsOf(doc)
  const axisHost = variantAxisHost(doc)

  return {
    component: doc.component,
    sections: doc.parts.map((part, index) => {
      const section = sections[index]
      if (!section) {
        throw new Error(`[component-api] 无法为 ${doc.component}.${part.name} 生成段落`)
      }

      const axisRows: SortableRow[] = (part.name === axisHost ? doc.variants : []).map((axis) => ({
        row: toAxisRow(html, axis),
        required: false,
        sortName: axis.axis,
      }))
      const propRows: SortableRow[] = part.props
        .filter((prop) => !isUtilityProp(prop.name))
        .map((prop) => ({
          row: toPropRow(html, part.name, prop),
          required: !prop.optional,
          sortName: prop.name,
        }))
      const primaryRows = [...axisRows, ...propRows]
        .sort((a, b) => Number(b.required) - Number(a.required) || compareText(a.sortName, b.sortName))
        .map(({ row }) => row)
      const utilityRows = part.props
        .filter((prop) => isUtilityProp(prop.name))
        .map((prop) => toPropRow(html, part.name, prop))

      return {
        part: part.name,
        title: section.title,
        slug: section.slug,
        ...(section.element ? { element: section.element } : {}),
        description: html[partDescriptionKey(part.name)] ?? '',
        primaryRows,
        utilityRows,
        dataAttrs: part.dataAttrs.map((attr, attrIndex) => ({
          displayName: `[${attr.attr}]`,
          description: html[dataAttrDescriptionKey(part.name, attrIndex)] ?? '',
        })),
      }
    }),
  }
}

/** 读取 middleware 写入当前页面的 API 模型；未命中 API 页直接报错。 */
export function componentApiPageOf(locals: { componentApiPage?: ComponentApiPage }): ComponentApiPage {
  if (!locals.componentApiPage) {
    throw new Error(
      '[component-api] 当前页面缺少 Astro.locals.componentApiPage——检查 routeMiddleware 是否注册了 component-api',
    )
  }
  return locals.componentApiPage
}
