import { copyFileSync, existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

/**
 * 在 dist/ 中生成仅用于发布的 package.json。
 *
 * 源 package.json 保留 `yaniverse` 导出条件，供 workspace 消费源码；
 * 发布包不能带该条件，因为 tarball 不包含 src/。
 */

type ExportTarget = string | ExportTarget[] | { [key: string]: ExportTarget } | null
type ExportsMap = Record<string, ExportTarget>

interface PublishManifest {
  files?: unknown
  imports?: unknown
  scripts?: unknown
  devDependencies?: unknown
  publishConfig?: Record<string, unknown>
  exports?: ExportsMap
  main?: string
  module?: string
  types?: string
  typings?: string
  browser?: string
  unpkg?: string
  [key: string]: unknown
}

const packageDir = resolve(process.argv[2] ?? '.')
const distDir = join(packageDir, 'dist')
const sourceManifestPath = join(packageDir, 'package.json')
const distManifestPath = join(distDir, 'package.json')

if (!existsSync(distDir)) {
  throw new Error(`dist/ 不存在：${distDir}`)
}

const source = JSON.parse(readFileSync(sourceManifestPath, 'utf8')) as PublishManifest
const manifest = structuredClone(source)

const workspacePackagesDir = resolve(packageDir, '../..', 'packages')
const workspaceVersions = new Map<string, string>()
if (existsSync(workspacePackagesDir)) {
  for (const entry of readdirSync(workspacePackagesDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue
    const manifestPath = join(workspacePackagesDir, entry.name, 'package.json')
    if (!existsSync(manifestPath)) continue
    const workspaceManifest = JSON.parse(readFileSync(manifestPath, 'utf8')) as {
      name?: string
      version?: string
    }
    if (workspaceManifest.name && workspaceManifest.version) {
      workspaceVersions.set(workspaceManifest.name, workspaceManifest.version)
    }
  }
}

for (const field of ['dependencies', 'optionalDependencies', 'peerDependencies'] as const) {
  const deps = manifest[field]
  if (!deps || typeof deps !== 'object') continue
  for (const [name, spec] of Object.entries(deps as Record<string, string>)) {
    if (!spec.startsWith('workspace:')) continue
    const version = workspaceVersions.get(name)
    if (!version) throw new Error(`找不到 workspace 包版本：${name}`)
    const mode = spec.slice('workspace:'.length)
    const next = mode === '^' ? `^${version}` : mode === '~' ? `~${version}` : version
    ;(deps as Record<string, string>)[name] = next
  }
}

Reflect.deleteProperty(manifest, 'files')
Reflect.deleteProperty(manifest, 'imports')
Reflect.deleteProperty(manifest, 'scripts')
Reflect.deleteProperty(manifest, 'devDependencies')

if (!manifest.publishConfig || typeof manifest.publishConfig !== 'object') {
  manifest.publishConfig = {}
}
const publishConfig = manifest.publishConfig
Reflect.deleteProperty(publishConfig, 'directory')
publishConfig.access ??= 'public'
publishConfig.registry ??= 'https://registry.npmjs.org/'

const stripDistPrefix = (value: unknown): unknown => {
  if (typeof value !== 'string') return value
  return value.replace(/^\.\/dist\//, './')
}

const stripSourceCondition = (condition: ExportTarget): ExportTarget => {
  if (typeof condition === 'string') return stripDistPrefix(condition) as string
  if (Array.isArray(condition)) return condition.map(stripSourceCondition)
  if (condition && typeof condition === 'object') {
    return Object.fromEntries(
      Object.entries(condition)
        .filter(([key]) => key !== 'yaniverse')
        .map(([key, value]) => [key, stripSourceCondition(value)]),
    )
  }
  return condition
}

if (manifest.exports) {
  manifest.exports = stripSourceCondition(manifest.exports) as ExportsMap
}

for (const field of ['main', 'module', 'types', 'typings', 'browser', 'unpkg'] as const) {
  const value = manifest[field]
  if (typeof value === 'string') manifest[field] = stripDistPrefix(value) as string
}

const assertTarget = (entry: string, kind: string, target: unknown): void => {
  if (typeof target !== 'string') return
  const clean = target.split('?')[0] ?? target
  const file = join(distDir, clean.replace(/^\.\//, ''))
  if (!existsSync(file)) {
    throw new Error(`exports["${entry}"].${kind} 指向不存在的文件：${target}`)
  }
}

const validateCondition = (entry: string, kind: string, condition: ExportTarget): void => {
  if (typeof condition === 'string') {
    assertTarget(entry, kind, condition)
    return
  }
  if (Array.isArray(condition)) {
    condition.forEach((item, index) => {
      validateCondition(entry, `${kind}[${index}]`, item)
    })
    return
  }
  if (condition && typeof condition === 'object') {
    for (const [key, value] of Object.entries(condition)) {
      validateCondition(entry, kind ? `${kind}.${key}` : key, value)
    }
  }
}

for (const [entry, condition] of Object.entries(manifest.exports ?? {})) {
  validateCondition(entry, '', condition)
}

writeFileSync(distManifestPath, `${JSON.stringify(manifest, null, 2)}\n`)

for (const file of ['README.md', 'LICENSE']) {
  const from = join(packageDir, file)
  if (existsSync(from)) copyFileSync(from, join(distDir, file))
}

console.log(`已生成发布清单：${distManifestPath}`)
