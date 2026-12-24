/**
 * 通用 Markdown 预渲染 collection loader。
 *
 * Astro 的 `LoaderContext.renderMarkdown` 只能从 content loader 调用，这里把各来源
 * 提供的 Markdown 文本统一交给站点处理器渲染。来源可以来自组件 catalog、手写正文
 * 或任何其他模块；本文件不包含具体来源的读取路径与字段语义。
 */
import { sep } from 'node:path'

import type { Loader, LoaderContext } from 'astro/loaders'

import { componentMarkdownSource } from './component-source.ts'
import type { MarkdownData, MarkdownFragmentGroup, MarkdownSource } from './types.ts'

type RenderMarkdown = LoaderContext['renderMarkdown']

async function renderText(render: RenderMarkdown, text: string, cache: Map<string, Promise<string>>): Promise<string> {
  if (text.trim() === '') return ''

  const cached = cache.get(text)
  if (cached) return cached

  const pending = (async () => {
    // renderMarkdown 会解析 frontmatter；文本以 `---` 开头时前置空行避免被当元数据吞掉
    const source = text.startsWith('---') ? `\n${text}` : text
    const { html } = await render(source)
    return html
  })()
  cache.set(text, pending)
  return pending
}

async function collectEntries(
  context: LoaderContext,
  sources: MarkdownSource[],
  root: URL,
): Promise<Array<{ id: string; data: MarkdownData }>> {
  const groups = new Map<string, MarkdownFragmentGroup>()
  const entries: Array<{ id: string; data: MarkdownData }> = []
  const cache = new Map<string, Promise<string>>()

  for (const source of sources) {
    for (const group of await source.collect(root)) {
      if (groups.has(group.id)) {
        throw new Error(`[markdown] 来源「${source.name}」产生了重复的条目 id：${group.id}`)
      }
      groups.set(group.id, group)

      const html: Record<string, string> = {}
      for (const [key, text] of Object.entries(group.fragments)) {
        html[key] = await renderText(context.renderMarkdown, text, cache)
      }
      entries.push({ id: group.id, data: { html } })
    }
  }

  return entries
}

async function reload(context: LoaderContext, sources: MarkdownSource[], root: URL): Promise<void> {
  const entries = await collectEntries(context, sources, root)
  const parsed: Array<{ id: string; data: Record<string, unknown> }> = []
  for (const entry of entries) {
    const parsedData = await context.parseData({ id: entry.id, data: entry.data })
    parsed.push({ id: entry.id, data: parsedData })
  }

  context.store.clear()
  for (const entry of parsed) {
    context.store.set(entry)
  }
}

function isUnderPath(filePath: string, basePath: string): boolean {
  if (filePath === basePath) return true
  return filePath.startsWith(basePath.endsWith(sep) ? basePath : `${basePath}${sep}`)
}

function watchSources(
  context: LoaderContext,
  sources: MarkdownSource[],
  root: URL,
  onReload: () => Promise<void>,
): () => void {
  const watcher = context.watcher
  if (!watcher) return () => {}

  const watchPaths = new Set<string>()
  for (const source of sources) {
    for (const filePath of source.watch?.(root) ?? []) watchPaths.add(filePath)
  }
  if (watchPaths.size === 0) return () => {}

  let timer: ReturnType<typeof setTimeout> | undefined
  const onChange = (filePath: string): void => {
    if (![...watchPaths].some((basePath) => isUnderPath(filePath, basePath))) return
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      timer = undefined
      void onReload()
        .then(() => context.logger.info(`Markdown 已重新渲染：${filePath}`))
        .catch((error: unknown) => {
          const message = error instanceof Error ? error.message : String(error)
          context.logger.error(`Markdown 重新渲染失败：${message}`)
        })
    }, 50)
  }

  for (const basePath of watchPaths) watcher.add(basePath)
  watcher.on('change', onChange)
  watcher.on('add', onChange)
  watcher.on('unlink', onChange)

  return () => {
    if (timer) clearTimeout(timer)
    watcher.off('change', onChange)
    watcher.off('add', onChange)
    watcher.off('unlink', onChange)
  }
}

const sources: MarkdownSource[] = [componentMarkdownSource]

export function markdownLoader(): Loader {
  let stopWatching: (() => void) | undefined

  return {
    name: 'yaniverse-markdown',
    load: async (context) => {
      const root = context.config.root
      const onReload = (): Promise<void> => reload(context, sources, root)

      await onReload()
      stopWatching?.()
      stopWatching = watchSources(context, sources, root, onReload)
    },
  }
}
