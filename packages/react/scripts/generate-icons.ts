/**
 * react 包图标 codegen：design 提取库 → React 图标组件集。
 *
 * 单源定位：框架产物全权在本脚本——持有 react 面图标清单（全名字面量，
 * VSCode Iconify IntelliSense 可直接预览），调 design 提取库拿节点树，
 * 渲染 JSX 组件源码写入 `icon-set.gen.tsx`。
 *
 * 直跑：pnpm --filter @yaniverse/react gen:icons
 * 复用：docs 等应用可 import 本脚本导出的 generateIconSet，传自己的清单与输出位。
 */

import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

import type { BodyNode, IconRecord } from '../../design/scripts/extract-icons.ts'
import { extractIconRecords } from '../../design/scripts/extract-icons.ts'

// ============================================================
// react 面图标清单
// ============================================================

/** 库内置图标全名（iconify prefix:name；分组注释仅维护用） */
export const REACT_ICON_NAMES = [
  // ========== 交互操作 ==========
  'tabler:loader-2', // Spinner 的手写基座消费
  'tabler:check',
  'tabler:x',
  'tabler:point-filled',
  'tabler:copy',
  'tabler:search',
  'tabler:edit',
  'tabler:trash',
  'tabler:filter',
  'tabler:settings',
  'tabler:refresh',
  'tabler:link',
  'tabler:external-link',
  'tabler:freeze-column',
  'tabler:layout-sidebar',
  'tabler:square-rounded-plus',
  'tabler:square-rounded-minus',
  'tabler:grip-vertical',
  'tabler:dots',
  'tabler:pin',
  'tabler:sort-ascending',
  'tabler:sort-descending',
  'tabler:plus',
  'tabler:minus',

  // ========== 可见性 ==========
  'tabler:eye',
  'tabler:eye-off',
  'tabler:eye-closed',

  // ========== 窗口控制 ==========
  'tabler:maximize',
  'tabler:minimize',
  'tabler:arrows-move',

  // ========== 方向与箭头 ==========
  'tabler:direction',
  'tabler:selector',
  'tabler:arrow-up',
  'tabler:arrow-down',
  'tabler:chevron-left',
  'tabler:chevron-right',
  'tabler:chevron-up',
  'tabler:chevron-down',
  'tabler:chevrons-left',
  'tabler:chevrons-right',

  // ========== 标记与符号 ==========
  'tabler:star',
  'tabler:clock',
  'tabler:home',
  'tabler:lock',
  'tabler:user',
  'tabler:users',
  'tabler:bell',

  // ========== 文件和文件夹 ==========
  'tabler:folder',
  'tabler:folder-open',
  'tabler:file',
  'tabler:file-type-js',

  // ========== 严重性 ==========
  'tabler:info-circle',
  'tabler:alert-triangle',
  'tabler:alert-circle',
  'tabler:circle-check',

  // ========== 主题（SB 演示；sun/moon 亦标注 docs 面共享） ==========
  'tabler:sun',
  'tabler:moon',
  'tabler:device-laptop',
] as const

// ============================================================
// 节点树 → JSX 源码（design 返回框架无关节点树，渲染知识在本框架包）
// ============================================================

/** JSX 文本转义（节点树 text 已按 HTML 实体解码，输出侧按 JSX 语法重转义） */
function escapeJsxText(value: string): string {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

function escapeJsxAttr(value: string): string {
  return escapeJsxText(value).replaceAll('"', '&quot;')
}

function renderAttrs(attrs: Record<string, string>): string {
  return Object.entries(attrs)
    .map(([name, value]) => `${name}="${escapeJsxAttr(value)}"`)
    .join(' ')
}

/**
 * 节点树 → JSX 文本（indent 为该行前导空格数；空元素自闭合，有子元素嵌套展开）
 */
function renderNodes(nodes: BodyNode[], indent: number): string {
  const pad = ' '.repeat(indent)
  const parts: string[] = []

  for (const node of nodes) {
    if (node.kind === 'text') {
      parts.push(`${pad}${escapeJsxText(node.value)}`)
      continue
    }
    const attrs = renderAttrs(node.attrs)
    const open = attrs === '' ? `<${node.tag}` : `<${node.tag} ${attrs}`
    if (node.children.length === 0) {
      parts.push(`${pad}${open} />`)
    } else {
      parts.push(`${pad}${open}>`)
      parts.push(renderNodes(node.children, indent + 2))
      parts.push(`${pad}</${node.tag}>`)
    }
  }

  return parts.join('\n')
}

/** 图标全名（prefix:name）→ 组件名（Icon + PascalCase name）；全名缺 name 段即抛错 */
function toComponentName(fullName: string): string {
  const name = fullName.split(':')[1] ?? ''
  if (name === '') throw new Error(`[icons-codegen] 图标全名缺 name 段：${fullName}`)
  const pascal = name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')
  return `Icon${pascal}`
}

/**
 * 渲染单个图标组件源码。JSDoc 携带 iconify 全名（消费处 hover 即见），
 * data-iconset 家族锚落 root svg（CSS 可按图标集覆盖）。
 *
 * `dataMode` 为真时组件经 `iconBodies` 内的原始 SVG 字符串渲染（innerHTML），
 * 供 `.astro` 等非 React 路径共用同一份数据；否则直接铺 JSX 节点树。
 */
function renderComponent(record: IconRecord, dataMode: boolean): string {
  const { fullName, w, h, nodes } = record
  const componentName = toComponentName(fullName)
  const doc = `/** ${fullName} */`
  const iconset = `data-iconset="${fullName.split(':')[0]}"`

  if (dataMode) {
    return `${doc}
export function ${componentName}(props: IconProps) {
  return (
    <Icon
      viewBox="0 0 ${w} ${h}"
      ${iconset}
      {...props}
      dangerouslySetInnerHTML={{ __html: iconBodies[${JSON.stringify(fullName)}].body }}
    />
  )
}`
  }

  if (nodes.length === 0) {
    // 空白图标（如占位 blank）：无子元素，Icon 自闭合
    return `${doc}
export function ${componentName}(props: IconProps) {
  return <Icon viewBox="0 0 ${w} ${h}" ${iconset} {...props} />
}`
  }

  const bodyJsx = renderNodes(nodes, 6)
  return `${doc}
export function ${componentName}(props: IconProps) {
  return (
    <Icon viewBox="0 0 ${w} ${h}" ${iconset} {...props}>
${bodyJsx}
    </Icon>
  )
}`
}

// ============================================================
// 生成入口（react 自用 + 下游应用复用）
// ============================================================

interface GenerateIconSetOptions {
  /** iconify 全名清单（如 'tabler:language'） */
  names: readonly string[]
  /** 产物绝对路径 */
  outputPath: string
  /**
   * 产物头部整段（注释 + import）。
   * 契约：必须提供 `Icon`（底座组件）与 `IconProps`（底座 props 类型）两个标识符。
   */
  header: string
  /**
   * 是否额外导出 `iconBodies`（iconify 全名 → 原始 SVG 字符串），
   * 并让组件经它渲染。开启后 `.astro` 等非 React 路径可直接读同一份数据。
   */
  exportBodies?: boolean
}

/**
 * 生成图标组件集产物：提取 → 渲染 → 写盘。
 *
 * 组件名唯一性：不同集合同名图标在此显式冲突（需引入集合前缀消解）。
 */
export async function generateIconSet({
  names,
  outputPath,
  header,
  exportBodies = false,
}: GenerateIconSetOptions): Promise<void> {
  const records = await extractIconRecords(names)

  const nameByComponent = new Map<string, string>()
  const components: string[] = []

  for (const record of records) {
    const componentName = toComponentName(record.fullName)
    const collided = nameByComponent.get(componentName)
    if (collided !== undefined) {
      throw new Error(
        `组件名冲突：${componentName} 同时映射 ${collided} 与 ${record.fullName}，需在 codegen 中引入集合前缀`,
      )
    }
    nameByComponent.set(componentName, record.fullName)
    components.push(renderComponent(record, exportBodies))
  }

  components.sort()

  const bodyExports = exportBodies
    ? [
        [
          '/** 图标原始数据（按 iconify 全名索引），供 `.astro` 等非 React 渲染路径使用。 */',
          'export const iconBodies = {',
          ...[...records]
            .sort((a, b) => a.fullName.localeCompare(b.fullName))
            .map(
              (record) =>
                `  ${JSON.stringify(record.fullName)}: { body: ${JSON.stringify(record.body)}, w: ${record.w}, h: ${record.h} },`,
            ),
          '} as const',
        ].join('\n'),
      ]
    : []

  const content = [header, ...bodyExports, ...components].join('\n')
  await mkdir(dirname(outputPath), { recursive: true })
  await writeFile(outputPath, `${content}\n`)
  console.log(`[icons-codegen] 生成 ${components.length} 个图标 → ${outputPath}`)
}

// ============================================================
// react 直跑入口
// ============================================================

const OUTPUT_PATH = resolve(import.meta.dirname, '../src/components/icons/icon-set.gen.tsx')

const HEADER = `/**
 * 内置单色图标集（构建期生成，请勿手动编辑）
 *
 * 生成：pnpm --filter @yaniverse/react gen:icons（来源：design 提取库 + REACT_ICON_NAMES）
 * 定位：单色 currentColor 语义图标（illustrations.tsx 为手绘多色装饰插画）。
 */

import type { IconProps } from './icon.tsx'

import { Icon } from './icon.tsx'
`

async function main(): Promise<void> {
  await generateIconSet({ names: REACT_ICON_NAMES, outputPath: OUTPUT_PATH, header: HEADER })
}

// 直跑守卫：作为入口执行时才跑 main；被 import 复用（docs 等）时只暴露函数
if (process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href) {
  void main()
}
