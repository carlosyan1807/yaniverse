/**
 * markdown collection 中组件条目的字段 key 约定与强类型访问入口。
 *
 * collection 本身只承诺通用的 `Record<string, string>` HTML 映射，不让 env.d.ts
 * 知道组件结构；组件侧只通过这些函数拼 key、读字段，避免直接裸索引 map。
 */
import type { MarkdownHtmlMap } from './types.ts'

export function partDescriptionKey(part: string): `parts.${string}.description` {
  return `parts.${part}.description`
}

export function propDescriptionKey(part: string, prop: string): `parts.${string}.props.${string}.description` {
  return `parts.${part}.props.${prop}.description`
}

export function variantDescriptionKey(axis: string): `variants.${string}.description` {
  return `variants.${axis}.description`
}

export function dataAttrDescriptionKey(part: string, index: number): `parts.${string}.dataAttrs.${number}.description` {
  return `parts.${part}.dataAttrs.${index}.description`
}

/** 读取 middleware 写入当前页面的 Markdown HTML 映射；未命中页面直接报错。 */
export function renderedMarkdownOf(locals: { renderedMarkdown?: MarkdownHtmlMap }): MarkdownHtmlMap {
  if (!locals.renderedMarkdown) {
    throw new Error(
      '[markdown] 当前页面缺少 Astro.locals.renderedMarkdown——检查 routeMiddleware 是否注册 rendered-markdown',
    )
  }
  return locals.renderedMarkdown
}

export function partDescriptionHtml(html: MarkdownHtmlMap, part: string): string {
  return html[partDescriptionKey(part)] ?? ''
}

export function propDescriptionHtml(html: MarkdownHtmlMap, part: string, prop: string): string {
  return html[propDescriptionKey(part, prop)] ?? ''
}

export function variantDescriptionHtml(html: MarkdownHtmlMap, axis: string): string {
  return html[variantDescriptionKey(axis)] ?? ''
}

export function dataAttrDescriptionHtml(html: MarkdownHtmlMap, part: string, index: number): string {
  return html[dataAttrDescriptionKey(part, index)] ?? ''
}
