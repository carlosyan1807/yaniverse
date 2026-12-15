/**
 * prose 文本的 markdown 渲染器（构建期、零客户端 JS）。
 *
 * 用 Astro 正文同款处理器（Sätteri）与 Astro 默认配置（`smartPunctuation` 关闭、
 * 链接白名单见 `#/plugins/link-safety.ts`）。处理器/渲染器单例复用，避免每个组件
 * 实例重复初始化。
 */
import { satteri } from '@astrojs/markdown-satteri'

import { linkSafety } from '#/plugins/link-safety.ts'

const processor = satteri({ features: { smartPunctuation: false }, hastPlugins: [linkSafety()] })

let renderer: ReturnType<typeof processor.createRenderer> | undefined

/** 渲染 markdown 为 HTML（渲染器只在首次调用时创建，可重复调用）。 */
export async function renderMarkdown(text: string): Promise<string> {
  renderer ??= processor.createRenderer({ syntaxHighlight: false })
  const { code } = await (await renderer).render(text)
  return code
}
