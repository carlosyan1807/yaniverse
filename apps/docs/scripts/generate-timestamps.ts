import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { relative, resolve, sep } from 'node:path'

import { LOCALES } from '#/lib/locales.ts'
import { compareText } from '#/lib/order.ts'
import { componentFromPageId } from '#/lib/page-route.ts'

import { reactCatalog } from './lib/frameworks/react.ts'
import type { CatalogOutputConfig } from './lib/types.ts'

/**
 * 生成全站页面的 lastUpdated 清单（本地维护，CI 不跑）。
 *
 * 为什么不在构建期查 git：CI/CF 的 clone 通常是浅历史，`git log -- <file>` 只能拿到
 * HEAD 的提交时间，所有页面会趋同。这里在本地全量历史下算好，构建只读清单。
 *
 * 时间取页面 mdx、组件数据（react.gen.json）与对应语言 overrides 的最后修改时间；
 * 工作区有未提交改动的文件按“现在”算，因此可以在提交前和源码一起进同一个 commit。
 */
interface TimestampManifest {
  version: number
  pages: Record<string, string>
}

const ROOT = resolve(import.meta.dirname, '../../..')
const DOCS_DIR = resolve(import.meta.dirname, '../src/content/docs')
const CATALOG_DIR = resolve(import.meta.dirname, '../src/catalog')
const MANIFEST_PATH = resolve(CATALOG_DIR, 'timestamps.gen.json')

function git(args: string[]): string {
  return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' }).trim()
}

function toRepoPath(file: string): string {
  return relative(ROOT, file).split(sep).join('/')
}

function collectContentFiles(directory: string, files: string[] = []): string[] {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const full = resolve(directory, entry.name)
    if (entry.isDirectory()) collectContentFiles(full, files)
    else if (/\.(md|mdx)$/.test(entry.name)) files.push(full)
  }
  return files
}

/** 内容文件 → Starlight 页面 id（与 route.entry.id 同形，index 归一化为空）。 */
function pageIdOf(file: string): string {
  const relativePath = relative(DOCS_DIR, file)
    .split(sep)
    .join('/')
    .replace(/\.(md|mdx)$/, '')
  if (relativePath === 'index') return ''
  return relativePath.replace(/\/index$/, '')
}

function localeLangOf(pageId: string): string {
  const locale = pageId.split('/')[0] ?? ''
  if (locale in LOCALES) return LOCALES[locale as keyof typeof LOCALES].lang
  return locale
}

/** 页面时间来源：mdx + 组件 catalog 数据 + 对应语言的组件级/框架级 overrides + 示例源码。 */
function sourcesFor(pageId: string, file: string, catalog: CatalogOutputConfig): string[] {
  const component = componentFromPageId(pageId)
  if (!component) return [file]

  const componentDirectory = resolve(catalog.catalogDir, component)
  const sources = [file, resolve(componentDirectory, catalog.catalogFile)]
  const overrides = resolve(componentDirectory, `overrides.${localeLangOf(pageId)}.yaml`)
  if (existsSync(overrides)) sources.push(overrides)
  const frameworkOverrides = resolve(catalog.frameworkOverridesDir, `overrides.${localeLangOf(pageId)}.yaml`)
  if (existsSync(frameworkOverrides)) sources.push(frameworkOverrides)
  const examplesDir = resolve(componentDirectory, 'examples')
  if (existsSync(examplesDir)) {
    for (const entry of readdirSync(examplesDir, { withFileTypes: true })) {
      if (entry.isFile() && entry.name.endsWith('.tsx')) sources.push(resolve(examplesDir, entry.name))
    }
  }
  return sources.filter((source) => existsSync(source))
}

function dirtyFiles(): Set<string> {
  const dirty = new Set<string>()
  const output = execFileSync('git', ['status', '--porcelain=v1', '-z', '--untracked-files=all'], {
    cwd: ROOT,
    encoding: 'utf8',
  })
  const entries = output.split('\0').filter(Boolean)
  for (let index = 0; index < entries.length; index += 1) {
    const entry = entries[index]
    if (!entry || entry.length < 4) continue
    const status = entry.slice(0, 2)
    dirty.add(resolve(ROOT, entry.slice(3)))
    // -z 下 R/C 条目会跟一个额外 token（重命名/复制的另一端），一并记为 dirty。
    if (status.includes('R') || status.includes('C')) {
      const other = entries[index + 1]
      if (other) dirty.add(resolve(ROOT, other))
      index += 1
    }
  }
  return dirty
}

function readPreviousManifest(): TimestampManifest | undefined {
  if (!existsSync(MANIFEST_PATH)) return undefined
  const parsed: unknown = JSON.parse(readFileSync(MANIFEST_PATH, 'utf-8'))
  if (typeof parsed !== 'object' || parsed === null) {
    throw new Error(`${MANIFEST_PATH} 不是对象`)
  }
  const manifest = parsed as Partial<TimestampManifest>
  if (manifest.version !== 1 || typeof manifest.pages !== 'object' || manifest.pages === null) {
    throw new Error(`${MANIFEST_PATH} 缺少 version: 1 或 pages`)
  }
  return manifest as TimestampManifest
}

function newestSourceTime(sources: string[], dirty: Set<string>, now: number): number {
  if (sources.some((source) => dirty.has(source))) return now

  let newest = 0
  for (const source of sources) {
    // --follow 让文件迁移（如 components/ → react/components/）保留原路径的历史；
    // --diff-filter=AM 跳过纯重命名提交，否则迁移当天会顶掉真实的最后修改时间。
    // 一次只能跟一个路径，所以逐来源查。
    const raw = git(['log', '--follow', '--diff-filter=AM', '-1', '--format=%ct', '--', toRepoPath(source)])
    const seconds = Number(raw)
    if (Number.isFinite(seconds) && seconds > 0) newest = Math.max(newest, seconds * 1000)
  }
  return newest || now
}

function generateTimestamps(catalog: CatalogOutputConfig): void {
  if (git(['rev-parse', '--is-shallow-repository']) === 'true') {
    throw new Error('generate-timestamps 需要完整 git 历史：先执行 git fetch --unshallow')
  }

  const dirty = dirtyFiles()
  const now = Date.now()
  const previous = readPreviousManifest()
  const pages: Record<string, string> = {}

  for (const file of collectContentFiles(DOCS_DIR).sort()) {
    const pageId = pageIdOf(file)
    const sources = sourcesFor(pageId, file, catalog)
    const sourceTime = newestSourceTime(sources, dirty, now)
    const previousTime = previous?.pages[pageId] ? Date.parse(previous.pages[pageId] as string) : Number.NaN
    const time = Math.max(sourceTime, Number.isFinite(previousTime) ? previousTime : 0)
    pages[pageId] = new Date(time).toISOString()
  }

  const sortedPages = Object.fromEntries(Object.entries(pages).sort(([left], [right]) => compareText(left, right)))
  const manifest: TimestampManifest = { version: 1, pages: sortedPages }
  const content = `${JSON.stringify(manifest, null, 2)}\n`
  const previousContent = existsSync(MANIFEST_PATH) ? readFileSync(MANIFEST_PATH, 'utf-8') : undefined

  if (content === previousContent) {
    console.log(`[timestamps] ${Object.keys(sortedPages).length} 页无变化`)
    return
  }

  writeFileSync(MANIFEST_PATH, content)
  console.log(`[timestamps] ${Object.keys(sortedPages).length} 页 → ${toRepoPath(MANIFEST_PATH)}`)
}

async function main(): Promise<void> {
  generateTimestamps(reactCatalog)
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error))
  process.exitCode = 1
})
