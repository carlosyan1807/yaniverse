/**
 * part 标题的锚 id 与元素 badge 挂载（Sätteri 插件，构建期运行）。
 *
 * 标题始终是 mdx 里手写的 `### Avatar.Root`：ToC 由 Starlight 从 heading 原生生成，
 * 顺序天然正确。插件只做两件事：
 * 1. mdast 阶段：文档含「能命中 catalog part」的标题时，在文档头注入 `PartElement` 的 import；
 * 2. hast 阶段：给这些标题设 kebab-case id，并在标题内挂一个元素标记组件节点。
 *
 * 为什么必须分两阶段：import 是文档级 ESM（`mdxjsEsm`），组件节点是 heading 的
 * 子节点（`mdxJsxTextElement`）；前者在 mdast 注入，后者在 hast 挂载，都走正常的
 * MDX 编译，最终由 Astro 在构建期渲染成静态 HTML（无 island）。
 *
 * 默认 slugger 会把 `Chip.Root` 压成 `chiproot`——点号被当成可忽略字符。这里把
 * 命中 catalog part 的标题 id 显式设为 kebab-case（`chip-root`），直接复用
 * `@yaniverse/toolkit` 的 `kebabCase`（分隔符集含 `.`）：`#chip-root` 既是 ToC 的
 * href，也是跨页引用 `[Chip.Root](/components/chip/#chip-root)` 的落点。
 *
 * id 只对命中 catalog part 的标题设置：PascalCase 但不属于任何 part 的标题
 * （普通正文标题）完全交给默认 slugger，插件不碰。标题写错（`Avatar.ROot`）
 * 查不到 part，同样不碰——插件没有依据判断作者意图，只有能识别为 part 的标题
 * 才接管。
 *
 * 为什么能覆盖默认值：Sätteri 的 heading-ids 插件排在我们的插件之后执行，
 * 它遇到已有 `id` 的标题直接沿用，并把同一个值写进 `astro.headings`（ToC 数据源）。
 *
 * 挂载节点的 children 必须为空：ToC 文本来自 heading 的 `textContent`，任何文本
 * 子节点都会让目录条目变成「Avatar.Root div」。
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { kebabCase, pascalCase } from '@yaniverse/toolkit'

const ELEMENT_COMPONENT = 'PartElement'
const ELEMENT_IMPORT = `import ${ELEMENT_COMPONENT} from '#/components/api/part-element.astro'`

/**
 * 需要接管的标题：`Avatar.GroupCount` / `Chip.Root`（带点），以及 `IconButton`
 * 这类 PascalCase 单词——后者的默认 slug 会退化成 `iconbutton`，不如 `icon-button` 好读。
 * 以大小写混合或全大写开头的单词都算；中文标题与英文散文不匹配（不允许空格）。
 */
const PART_HEADING = /^[A-Z][A-Za-z0-9]*(?:\.[A-Za-z][A-Za-z0-9]*)?$/

/** 本地最小面：只声明本插件用到的字段，避免把 Sätteri 的内部类型拖进配置层 */
interface MdastNode {
  type: string
  value?: string
  children?: MdastNode[]
}

interface MdastContext {
  readonly fileURL: URL | undefined
  textContent(node: MdastNode): string
  prependChild(node: MdastNode, child: unknown): void
}

interface HastNode {
  type: string
  value?: string
  properties?: Record<string, unknown>
  children?: HastNode[]
}

interface HastContext {
  readonly fileURL: URL | undefined
  textContent(node: HastNode): string
  setProperty(node: HastNode, key: string, value: unknown): void
  appendChild(node: HastNode, child: unknown): void
}

const catalogDir = path.resolve(import.meta.dirname, '../catalog/components')
/** dev 下 react.json 会被 gen 重写：缓存以 mtime 为键，改文件即失效（不用重启 dev）。 */
const elementCache = new Map<string, { mtimeMs: number; elements: Map<string, string> }>()

/** 组件目录 → part 名 → element（catalog 产物；缺文件时返回空表） */
function partElements(comp: string): Map<string, string> {
  const file = path.join(catalogDir, comp, 'react.json')
  if (!fs.existsSync(file)) return new Map()
  const { mtimeMs } = fs.statSync(file)
  const cached = elementCache.get(comp)
  if (cached && cached.mtimeMs === mtimeMs) return cached.elements
  const map = new Map<string, string>()
  const api = JSON.parse(fs.readFileSync(file, 'utf-8')) as {
    parts: { name: string; element?: string }[]
  }
  for (const part of api.parts) if (part.element) map.set(part.name, part.element)
  elementCache.set(comp, { mtimeMs, elements: map })
  return map
}

/** 文档 URL → 组件目录名（`…/components/avatar.mdx` → `avatar`） */
function componentOf(fileURL: URL | undefined): string | undefined {
  if (!fileURL?.pathname.endsWith('.mdx')) return undefined
  return path.basename(fileURLToPath(fileURL), '.mdx')
}

/**
 * 标题文本 → part 名：
 * `Avatar.Root` → `Root`、`Button` → `Root`（组件根）、`IconButton` → `IconButton`。
 */
function partOf(comp: string, text: string): string {
  const pascal = pascalCase(comp)
  if (text === pascal) return 'Root'
  if (text.startsWith(`${pascal}.`)) return text.slice(pascal.length + 1)
  return text
}

/** mdast 阶段：只在含 part 标题的文档里注入 badge 组件的 import（避免全站 mdx 都带一份无用导入） */
export function partHeadingsMdast() {
  return {
    name: 'yaniverse-part-headings-mdast',
    before(root: MdastNode, ctx: MdastContext) {
      const comp = componentOf(ctx.fileURL)
      if (!comp) return
      const parts = partElements(comp)
      const hasPart = (root.children ?? []).some(
        (child) =>
          child.type === 'heading' &&
          PART_HEADING.test(ctx.textContent(child).trim()) &&
          parts.has(partOf(comp, ctx.textContent(child).trim())),
      )
      if (hasPart) ctx.prependChild(root, { type: 'mdxjsEsm', value: ELEMENT_IMPORT })
    },
  }
}

/** hast 阶段：part 标题设 kebab-case id，并在标题行尾挂 badge 组件 */
export function partHeadingsHast() {
  return {
    name: 'yaniverse-part-headings-hast',
    element: {
      filter: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
      visit(node: HastNode, ctx: HastContext) {
        const text = ctx.textContent(node).trim()
        if (!PART_HEADING.test(text)) return

        const comp = componentOf(ctx.fileURL)
        if (!comp) return
        const element = partElements(comp).get(partOf(comp, text))
        if (!element) return
        ctx.setProperty(node, 'id', kebabCase(text))
        ctx.appendChild(node, {
          type: 'mdxJsxTextElement',
          name: ELEMENT_COMPONENT,
          attributes: [{ type: 'mdxJsxAttribute', name: 'element', value: element }],
          children: [],
        })
      },
    },
  }
}
