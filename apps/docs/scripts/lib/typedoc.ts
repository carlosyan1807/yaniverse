/**
 * typedoc JSON 的读取与导航。
 *
 * 这一层只回答三类问题：**有哪些组件**（typedoc.json 的 entryPoints）、
 * **某个模块里有哪些接口**（kind=256 + 前缀过滤）、**接口按什么序排**
 * （`index.ts` 的 `Object.assign` 运行时键序）。把 reflection 转成展示串是
 * `type-to-string.ts` 的事，两者不互相依赖。
 */

import fs from 'node:fs'
import path from 'node:path'

import { pascalCase } from '@yaniverse/toolkit'

import { displayName } from './display-name.ts'

/** typedoc comment 的最小面（消费层只碰 summary 与 blockTags） */
export interface TdComment {
  summary?: { kind: string; text: string }[]
  blockTags?: { tag: string; content?: { text: string }[] }[]
}

/** typedoc reflection 的最小面（消费层只碰这些字段） */
export interface TdReflection {
  name: string
  kind: number
  flags?: { isOptional?: boolean }
  comment?: TdComment
  sources?: { fileName: string; line: number }[]
  children?: TdReflection[]
  /** 函数形态的签名（`type: 'reflection'` 的 declaration 或函数声明节点上） */
  signatures?: TdSignature[]
  type?: TdType
}

/** 一个函数签名的最小面。`export function` 的 JSDoc 落在 `comment`（reflection 本体没有） */
export interface TdSignature {
  comment?: TdComment
  parameters?: { name: string; type?: TdType }[]
  type?: TdType
}

/** typedoc type AST 的最小面 */
export interface TdType {
  type: string
  name?: string
  value?: string | number | boolean
  operator?: string
  types?: TdType[]
  elements?: TdType[]
  elementType?: TdType
  target?: number | { qualifiedName?: string } | TdType
  typeArguments?: TdType[]
  /** 泛型实参是未解析的类型参数（如 zag 的 `ValueChangeDetails<T>` 里的 T） */
  refersToTypeParameter?: boolean
  declaration?: { children?: TdReflection[]; signatures?: TdSignature[] }
}

/**
 * 组件前缀外的同页部件（其 *Props 也归该组件页）。
 * 每组件一个 index.ts 后按前缀收接口，button 页的 IconButton 不带 Button 前缀，此表补白。
 */
const EXTRA_PREFIXES: Record<string, string[]> = {
  button: ['IconButton'],
}

let typedocRootCache: { children: TdReflection[] } | undefined

/**
 * typedoc JSON 根（惰性；import 本模块不触发文件读取）。
 * 只读一次、进程内缓存——gen 是单次批处理，重复解析 6MB JSON 没有收益。
 */
export function getTypedocRoot(): { children: TdReflection[] } {
  if (typedocRootCache) return typedocRootCache
  const file = path.resolve(import.meta.dirname, '../../.cache/typedoc.gen.json')
  if (!fs.existsSync(file)) {
    throw new Error('gen:docs 缺 .cache/typedoc.gen.json，先跑：pnpm --filter @yaniverse/docs exec typedoc')
  }
  typedocRootCache = JSON.parse(fs.readFileSync(file, 'utf-8')) as { children: TdReflection[] }
  return typedocRootCache
}

/** typedoc.json entries → 组件清单（路径 …/components/ui/<name>/index.ts） */
export function getTypedocComponents(): string[] {
  const config = JSON.parse(fs.readFileSync(path.resolve(import.meta.dirname, '../../typedoc.json'), 'utf-8')) as {
    entryPoints: string[]
  }
  return config.entryPoints
    .map((entry) => entry.match(/components\/ui\/([^/]+)\/index\.ts$/)?.[1])
    .filter((name): name is string => Boolean(name))
}

/** 模块内按名字找接口（kind 256 = Interface；typedoc 多 entry 分组：模块名 = 组件名） */
export function findInterface(modName: string, name: string): TdReflection {
  const mod = getTypedocRoot().children.find((m) => m.name === modName)
  const hit = mod?.children?.find((c) => c.name === name && c.kind === 256)
  if (!hit) throw new Error(`gen:docs typedoc JSON 模块 ${modName} 未找到接口 ${name}`)
  return hit
}

/**
 * 模块内接口自动收集：kind=256、以 Props 结尾、以组件前缀（或 EXTRA_PREFIXES 补白）开头；
 * 排除非部件面（Use 前缀、ContextProps、Translations、Details 结尾）与组装体别名
 * （`<Comp>Props` 在 `<Comp>RootProps` 同在时视为 root 的导出别名，不重复收）。
 */
export function collectInterfaces(modName: string, comp: string): string[] {
  const mod = getTypedocRoot().children.find((m) => m.name === modName)
  if (!mod) throw new Error(`gen:docs typedoc JSON 未找到模块 ${modName}`)
  // 接口名是 PascalCase，模块名是组件目录名——目录名可能是 kebab-case（item-content），
  // 必须转成全大写分词再拼，否则拼出 `Item-content` 对不上任何接口
  const pascalComp = pascalCase(comp)
  const prefixes = [pascalComp, ...(EXTRA_PREFIXES[comp] ?? [])]
  const hasRootProps = mod.children?.some((c) => c.name === `${pascalComp}RootProps` && c.kind === 256) ?? false
  return (mod.children ?? [])
    .filter((c) => c.kind === 256)
    .map((c) => c.name)
    .filter(
      (name) =>
        /Props$/.test(name) &&
        prefixes.some((p) => name.startsWith(p) && name.length > p.length && /^[A-Z]/.test(name.slice(p.length))) &&
        !name.startsWith('Use') &&
        !/((Context|Parts)Props|Translations|Details)$/.test(name) &&
        !(hasRootProps && name === `${pascalComp}Props`),
    )
}

/**
 * 接口序跟组件 index.ts 的 Object.assign 声明序走（嵌套结构序，Root/RootProvider 最前）。
 * typedoc 只看 import 声明（biome organizeImports 按字母排），assign 属性赋值无声明符号、
 * 序拿不到——这里动态 import 组件对象运行时取 Object.keys（键 K → 候选接口 `${Pascal}${K}Props`），
 * 与 index.ts 永远同步零维护；assign 里对不上的接口（组装体别名等）按原序垫尾，宁多序不丢接口。
 */
export async function assignOrderedInterfaces(comp: string, interfaces: string[]): Promise<string[]> {
  const modPath = path.resolve(import.meta.dirname, `../../../../packages/react/src/components/ui/${comp}/index.ts`)
  // tsx 4 的 esbuild 转译走 classic JSX runtime（React.createElement），而组件包顶层存在
  // JSX 常量（如 avatar 的 defaultAvatarLoadingIndicator）。gen 只取 Object.keys 不做渲染，
  // 以 global React 满足 classic 引用即可；真 JSX 语义由构建链（vite react-jsx）保证，与此处无关。
  const react = (await import('react')) as unknown as Record<string, unknown>
  if (!(globalThis as { React?: unknown }).React) (globalThis as { React?: unknown }).React = react
  const mod = (await import(modPath)) as Record<string, unknown>
  const pascal = pascalCase(comp)
  const exported = mod[pascal]
  // 组件完全体是 function（Object.assign 包裹），键集=assign 后的 own 属性
  if (typeof exported !== 'function' && typeof exported !== 'object') return interfaces
  const target = exported as Record<string, unknown>
  const ordered: string[] = []
  for (const key of Object.keys(target)) {
    const iface = `${pascal}${key}Props`
    if (interfaces.includes(iface)) ordered.push(iface)
  }
  for (const iface of interfaces) if (!ordered.includes(iface)) ordered.push(iface)
  return ordered
}

/**
 * @defaultValue 内容规范化为源码文本。
 *
 * 剥两类包裹：typedoc 自动包的三反引号 code fence，以及 JSDoc 作者写的整段行内反引号
 * （`` `<Spinner />` `` 在 IDE 提示里有代码高亮；展示层直接交给 Code，不需要 markdown 包裹）。
 */
function normalizeDefaultValue(text: string): string | undefined {
  let value = text.trim()
  if (value === '') return undefined
  const fence = value.match(/^```[a-z]*\n([\s\S]*?)\n```$/)
  if (fence) value = fence[1]?.trim() ?? ''
  else if (value.length >= 2 && value.startsWith('`') && value.endsWith('`')) {
    value = value.slice(1, -1).trim()
  }
  return value === '' ? undefined : value
}

/**
 * typedoc 的注释落点跟着导出形态走：`export const` 落在 reflection 本体，
 * `export function` 落在 `signatures[0]`。两个落点都认，调用方不用关心导出形态。
 * reflection 本体存在但为空对象时也回退签名（typedoc 对 function 会给空壳）。
 */
function pickComment(ref: TdReflection): TdComment | undefined {
  const hasContent = (comment: TdComment | undefined): boolean =>
    Boolean(comment && ((comment.summary?.length ?? 0) > 0 || (comment.blockTags?.length ?? 0) > 0))
  if (hasContent(ref.comment)) return ref.comment
  return ref.signatures?.[0]?.comment ?? ref.comment
}

/** comment → 正文 + `@deprecated` / `@since` 说明 + `@defaultValue` 声明默认值 + `@element` 渲染元素 */
export function readComment(ref: TdReflection): {
  description: string
  deprecated: string | undefined
  since: string | undefined
  default: string | undefined
  element: string | undefined
} {
  const comment = pickComment(ref)
  if (!comment)
    return { description: '', deprecated: undefined, since: undefined, default: undefined, element: undefined }
  const description = (comment.summary ?? [])
    .map((part) => part.text)
    .join('')
    .trim()
  const blockTags = comment.blockTags ?? []
  const tagText = (tag: string): string | undefined => {
    const found = blockTags.find((entry) => entry.tag === tag)
    if (found === undefined) return undefined
    return (found.content ?? [])
      .map((part) => part.text)
      .join('')
      .trim()
  }
  const defaultValue = blockTags.find((tag) => tag.tag === '@defaultValue')
  const defaultText = (defaultValue?.content ?? [])
    .map((part) => part.text)
    .join('')
    .trim()
  return {
    description,
    deprecated: tagText('@deprecated'),
    since: tagText('@since'),
    default: normalizeDefaultValue(defaultText),
    element: tagText('@element'),
  }
}

/** reference target → 简名（对象形态取 qualifiedName 尾段；-1 等 builtin fallback） */
export function refName(target: TdType['target']): string {
  const qn = (target as { qualifiedName?: unknown } | undefined)?.qualifiedName
  if (typeof qn === 'string') return qn.split('.').pop() ?? 'unknown'
  return 'unknown'
}

/**
 * 归属判定（按声明文件，不受 @types/react 英文 JSDoc 干扰）：
 * - 自家 API 面（badge 用的 `component`）：声明在 packages/react/src（含 shared/styled 推导产物）、
 *   @ark-ui 或 @zag-js 的组件 API 面
 * - 其余（DOM/react 标准透传面）：不落盘——我们要的是组件自己的契约，
 *   `HTMLAttributes` 那几百个标准属性读者不需要在组件页上看第二遍
 */
export function isOwnApi(fileName: string): boolean {
  return fileName.includes('packages/react/src/') || fileName.includes('@ark-ui') || fileName.includes('@zag-js')
}

export { displayName }
