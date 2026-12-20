/**
 * typedoc JSON 的读取与导航。
 *
 * 这一层只回答：**有哪些组件**（typedoc JSON 根的模块名）、**某 part 的 props
 * 反射**（按 TS 解析出的公开导出名定位接口/type alias，沿 reference target 追）、
 * **reflection id 寻址**（联合 type alias 的分支展开用）。把 reflection 转成展示串是
 * `type-to-string.ts` 的事，两者不互相依赖。
 */

import fs from 'node:fs'
import path from 'node:path'

import type { JSONOutput } from 'typedoc'

let typedocRootCache: JSONOutput.ProjectReflection | undefined

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isReflection(value: unknown): value is JSONOutput.SomeReflection {
  return isRecord(value) && typeof value.id === 'number' && typeof value.kind === 'number'
}

export function getReflectionTarget(reflection: JSONOutput.SomeReflection): number | undefined {
  if (!('target' in reflection) || typeof reflection.target !== 'number') return undefined
  return reflection.target
}

export function isDeclarationReflection(
  reflection: JSONOutput.SomeReflection,
): reflection is JSONOutput.DeclarationReflection {
  return reflection.variant === 'declaration'
}

/**
 * typedoc JSON 根（惰性；import 本模块不触发文件读取）。
 * 只读一次、进程内缓存——gen 是单次批处理，重复解析 6MB JSON 没有收益。
 */
export function getTypedocRoot(): JSONOutput.ProjectReflection {
  if (typedocRootCache) return typedocRootCache
  const file = path.resolve(import.meta.dirname, '../../.cache/typedoc.gen.json')
  if (!fs.existsSync(file)) {
    throw new Error('gen:docs 缺 .cache/typedoc.gen.json，先跑：pnpm --filter @yaniverse/docs exec typedoc')
  }
  typedocRootCache = JSON.parse(fs.readFileSync(file, 'utf-8')) as JSONOutput.ProjectReflection
  return typedocRootCache
}

/** typedoc JSON 根模块名 → 组件清单（entryPoints 全量收集 components/ui/<name>/index.ts） */
export function getTypedocComponents(): string[] {
  return (getTypedocRoot().children ?? []).map((module) => module.name)
}

let reflectionByIdCache: Map<number, JSONOutput.SomeReflection> | undefined

/** typedoc JSON 内按 reflection id 索引（type reference / reference alias 的 target 是数字 id）。 */
export function resolveReflectionById(id: number): JSONOutput.SomeReflection | undefined {
  if (!reflectionByIdCache) {
    const map = new Map<number, JSONOutput.SomeReflection>()
    const seen = new WeakSet<object>()
    const visit = (value: unknown): void => {
      if (typeof value !== 'object' || value === null || seen.has(value)) return
      seen.add(value)
      if (Array.isArray(value)) {
        for (const item of value) visit(item)
        return
      }
      if (!isRecord(value)) return
      if (isReflection(value)) {
        map.set(value.id, value)
      }
      for (const item of Object.values(value)) visit(item)
    }
    visit(getTypedocRoot())
    reflectionByIdCache = map
  }
  return reflectionByIdCache.get(id)
}

function referencedPropsReflection(
  reflection: JSONOutput.SomeReflection,
): JSONOutput.DeclarationReflection | undefined {
  const target = getReflectionTarget(reflection)
  if (typeof target !== 'number') return undefined
  const resolved = resolveReflectionById(target)
  if (!resolved) return undefined
  if (isDeclarationReflection(resolved)) {
    if (resolved.kind === 256 || resolved.kind === 2097152) return resolved
  }
  if (resolved.variant === 'reference') return referencedPropsReflection(resolved)
  return undefined
}

/**
 * 模块内按公开导出名找 part 的 props 反射。
 *
 * 同名接口 / type alias 直接命中；重导出别名（typedoc 的 ReferenceReflection，如 MenuProps）
 * 沿 target id 追到接口。propsNames 来自 TypeScript 对组件值 props 类型的导出名解析，
 * 不按接口名前缀猜。
 */
export function findPropsReflection(modName: string, names: readonly string[]): JSONOutput.DeclarationReflection {
  const mod = getTypedocRoot().children?.find((m) => m.name === modName)
  if (!mod) throw new Error(`gen:docs typedoc JSON 未找到模块 ${modName}`)
  for (const name of names) {
    const hit = mod.children?.find((child) => child.name === name)
    if (!hit) continue
    if (hit.kind === 256 || hit.kind === 2097152) return hit
    if (hit.kind === 4194304) {
      const target = referencedPropsReflection(hit)
      if (target) return target
    }
  }
  throw new Error(`gen:docs typedoc JSON 模块 ${modName} 未找到 props 类型：${names.join(' / ')}`)
}

/** inline props 组件（如 portal）的导出函数反射：参数类型由 props.ts 展开。 */
export function findComponentReflection(modName: string, exportName: string): JSONOutput.DeclarationReflection {
  const mod = getTypedocRoot().children?.find((m) => m.name === modName)
  if (!mod) throw new Error(`gen:docs typedoc JSON 未找到模块 ${modName}`)
  const hit = mod.children?.find((child) => child.name === exportName)
  if (!hit) throw new Error(`gen:docs typedoc JSON 模块 ${modName} 未找到组件导出 ${exportName}`)
  if (hit.kind !== 64 && hit.kind !== 32) {
    throw new Error(`gen:docs ${modName}.${exportName} 不是可展开的组件反射（kind=${hit.kind}）`)
  }
  return hit
}

/**
 * @defaultValue 内容规范化为源码文本。
 *
 * 剥两类包裹：typedoc 自动包的三反引号 code fence，以及 JSDoc 作者写的整段行内反引号
 * （作者在值两侧套一层反引号，IDE 提示里就有代码高亮；展示层直接交给 Code，不需要 markdown 包裹）。
 * 行内 code 按 Markdown 规则处理首尾等长的反引号 run：双反引号包裹、内侧带空格 padding
 * 的模板字面量默认值也会被剥到源码文本。
 */
export function normalizeDefaultValue(text: string): string | undefined {
  let value = text.trim()
  if (value === '') return undefined
  const fence = value.match(/^```[a-z]*\n([\s\S]*?)\n```$/)
  if (fence) value = fence[1]?.trim() ?? ''
  else {
    const lead = value.match(/^(`+)/)?.[1]
    const trail = value.match(/(`+)$/)?.[1]
    if (lead && trail && lead.length === trail.length) {
      value = value.slice(lead.length, -lead.length).trim()
    }
  }
  return value === '' ? undefined : value
}

/**
 * typedoc 的注释落点跟着导出形态走：`export const` 落在 reflection 本体，
 * `export function` 落在 `signatures[0]`。两个落点都认，调用方不用关心导出形态。
 * reflection 本体存在但为空对象时也回退签名（typedoc 对 function 会给空壳）。
 */
function pickComment(ref: JSONOutput.DeclarationReflection): JSONOutput.Comment | undefined {
  const hasContent = (comment: JSONOutput.Comment | undefined): boolean =>
    Boolean(comment && ((comment.summary?.length ?? 0) > 0 || (comment.blockTags?.length ?? 0) > 0))
  if (hasContent(ref.comment)) return ref.comment
  return ref.signatures?.[0]?.comment ?? ref.comment
}

/** comment → 正文 + `@deprecated` / `@since` 说明 + `@defaultValue` 声明默认值 + `@element` 渲染元素 */
export function readComment(ref: JSONOutput.DeclarationReflection): {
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
export function refName(target: JSONOutput.ReferenceType['target'] | undefined): string {
  if (typeof target !== 'object' || target === null || typeof target.qualifiedName !== 'string') return 'unknown'
  return target.qualifiedName.split('.').pop() ?? 'unknown'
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
