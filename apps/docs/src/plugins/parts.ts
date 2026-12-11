/**
 * catalog part 的读取与判定（构建期）。
 *
 * 数据源是 gen:docs 产物 `src/catalog/components/<comp>/react.json`：
 * part 名 → 渲染元素（badge 展示用）。dev 下文件会被 gen 重写，缓存以 mtime 为键。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { pascalCase } from '@yaniverse/toolkit'

const catalogDir = path.resolve(import.meta.dirname, '../catalog/components')
const elementCache = new Map<string, { mtimeMs: number; elements: Map<string, string> }>()

/**
 * 需要接管的标题：`Avatar.GroupCount` / `Chip.Root`（带点），以及 `IconButton`
 * 这类 PascalCase 单词——后者的默认 slug 会退化成 `iconbutton`，不如 `icon-button` 好读。
 * 以大小写混合或全大写开头的单词都算；中文标题与英文散文不匹配（不允许空格）。
 */
export const PART_HEADING = /^[A-Z][A-Za-z0-9]*(?:\.[A-Za-z][A-Za-z0-9]*)?$/

/** 组件目录 → part 名 → element（catalog 产物；缺文件时返回空表） */
export function partElements(comp: string): Map<string, string> {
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
export function componentOf(fileURL: URL | undefined): string | undefined {
  if (!fileURL?.pathname.endsWith('.mdx')) return undefined
  return path.basename(fileURLToPath(fileURL), '.mdx')
}

/**
 * 标题文本 → part 名：
 * `Avatar.Root` → `Root`、`Button` → `Root`（组件根）、`IconButton` → `IconButton`。
 */
export function partOf(comp: string, text: string): string {
  const pascal = pascalCase(comp)
  if (text === pascal) return 'Root'
  if (text.startsWith(`${pascal}.`)) return text.slice(pascal.length + 1)
  return text
}
