/**
 * 通用 Markdown 预渲染 collection 的契约。
 *
 * 来源（source）只负责产出「entry id → 字段 key → Markdown 原文」；
 * loader 统一调用站点 Markdown 管线渲染，不关心字段属于注释、正文还是其他内容。
 */
export type MarkdownHtmlMap = Readonly<Record<string, string>>

export type MarkdownData = {
  /** 字段 key → 渲染后的 HTML，与输入 fragments 的 key 对齐 */
  html: MarkdownHtmlMap
}

export interface MarkdownFragmentGroup {
  /** content collection 的 entry id */
  id: string
  /** 字段 key → Markdown 原文 */
  fragments: Record<string, string>
}

export interface MarkdownSource {
  /** 用于报错与日志的来源名 */
  name: string
  /** 收集待渲染的 Markdown 分组；root 是站点根 URL */
  collect(root: URL): Promise<MarkdownFragmentGroup[]> | MarkdownFragmentGroup[]
  /** dev 下需要监听变更的文件或目录（绝对路径） */
  watch?(root: URL): string[]
}
