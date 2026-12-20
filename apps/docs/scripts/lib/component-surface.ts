/**
 * 组件公开面（index.ts）：part 清单与 types 的唯一组装层。
 *
 * 判定不靠接口名后缀猜：运行时 import 组件模块得到 `Object.assign` 的真实引用结构，
 * TypeScript 符号解析（见 `ts-surface.ts`）给出每个组件值的 props 类型符号与源码 JSDoc。
 * 两条线用运行时值相等对齐：
 * - 主组件 = `<ComponentDirPascalCase>` 导出；成员 part = 主对象 `Object.keys` 里的组件值；
 * - 独立组件（`standalone`）= 模块顶层导出但不在主对象上的组件值；
 * - 与主组件同一引用的 `.Root` 不重复成 part，真正不同的 `.Root` 才保留为独立 part；
 * - part 注释/@element 来自组件目标声明的 JSDoc（Object.assign 沿第一个参数追到真实声明）；
 * - `types` 是其余公开导出的 interface/type alias 源码原文。
 *
 * 本模块与 `props.ts`、`ts-surface.ts` 不直接认识 React；框架专属路径、运行时守卫、
 * 来源判定由 ComponentFramework 提供（见 `frameworks/react.ts`）。
 */

import ts from 'typescript'

import { pascalCase } from '@yaniverse/toolkit'

import type { ComponentTypeDecl } from '../../src/catalog/types.ts'
import type { SourceClassifier } from './component-prop.ts'
import type { ModuleContext, PropsRef } from './ts-surface.ts'
import { getModuleContext, readPartComment, resolveAlias, resolvePropsForExport } from './ts-surface.ts'

export interface SurfacePart {
  /** part 键：主组件为 PascalCase(目录名)、成员为装配键、独立组件为导出名 */
  name: string
  /** 对齐到 TypeScript 符号的运行时导出名（inline props 的 typedoc 回退查找用） */
  exportName: string
  /** typedoc JSON 中 props 类型可能使用的公开导出名（按 TS 声明序；inline 组件为空） */
  propsNames: string[]
  description: string
  element?: string
  standalone?: boolean
}

export interface ComponentSurface {
  parts: SurfacePart[]
  types: Record<string, ComponentTypeDecl>
}

export type ComponentValue = Record<string, unknown>

export interface ComponentFramework {
  /** UI 组件源码根目录（TS checker 与运行时 import 共用） */
  componentDir: string
  tsconfigPath: string
  typedocJson: string
  catalogDir: string
  catalogFile: string
  loadRuntimeModule(component: string): Promise<Record<string, unknown>>
  isComponentValue(value: unknown): value is ComponentValue
  isPublicExportName(name: string, value: unknown): boolean
  isDeferredTypeName(name: string): boolean
  classifySource: SourceClassifier
}

const surfaceCaches = new Map<ComponentFramework, Map<string, Promise<ComponentSurface>>>()

function extractTypes(
  framework: ComponentFramework,
  ctx: ModuleContext,
  partProps: Set<ts.Symbol>,
): Record<string, ComponentTypeDecl> {
  const types = new Map<string, ComponentTypeDecl>()
  for (const exp of ctx.exports) {
    if (framework.isDeferredTypeName(exp.name)) continue
    const target = resolveAlias(ctx.checker, exp)
    if (partProps.has(target)) continue
    if ((target.flags & (ts.SymbolFlags.Interface | ts.SymbolFlags.TypeAlias)) === 0) continue
    const declaration = target.declarations?.find(
      (decl) => ts.isInterfaceDeclaration(decl) || ts.isTypeAliasDeclaration(decl),
    )
    if (!declaration) continue
    types.set(exp.name, { code: declaration.getText(declaration.getSourceFile()).trim() })
  }
  return Object.fromEntries([...types.entries()].sort(([a], [b]) => a.localeCompare(b, 'en')))
}

export function getComponentSurface(framework: ComponentFramework, component: string): Promise<ComponentSurface> {
  let cache = surfaceCaches.get(framework)
  if (!cache) {
    cache = new Map<string, Promise<ComponentSurface>>()
    surfaceCaches.set(framework, cache)
  }
  const cached = cache.get(component)
  if (cached) return cached
  const task = buildSurface(framework, component).catch((error: unknown) => {
    cache.delete(component)
    throw error
  })
  cache.set(component, task)
  return task
}

async function buildSurface(framework: ComponentFramework, component: string): Promise<ComponentSurface> {
  const base = pascalCase(component)
  const runtime = await framework.loadRuntimeModule(component)
  const main = runtime[base]
  if (!framework.isComponentValue(main)) {
    throw new Error(`gen:docs ${component}/index.ts 缺少主组件导出 ${base}`)
  }
  const ctx = getModuleContext(framework, component)
  const exportNamesByValue = new Map<unknown, string[]>()
  for (const name of Object.keys(runtime)) {
    if (!framework.isPublicExportName(name, runtime[name])) continue
    const value = runtime[name]
    const names = exportNamesByValue.get(value) ?? []
    names.push(name)
    exportNamesByValue.set(value, names)
  }

  const parts: SurfacePart[] = []
  const partProps = new Set<ts.Symbol>()
  const usedValues = new Set<unknown>()
  const usedNames = new Set<string>()

  const addPart = (name: string, value: unknown, options: { standalone?: boolean; preferred?: string }): void => {
    const candidates = [...(exportNamesByValue.get(value) ?? [])]
    if (options.preferred && candidates.includes(options.preferred)) {
      candidates.splice(candidates.indexOf(options.preferred), 1)
      candidates.unshift(options.preferred)
    }
    if (candidates.length === 0) {
      throw new Error(`gen:docs ${component} 的 part ${name} 没有运行时顶层导出，无法对齐 TypeScript 符号`)
    }
    let chosen: string | undefined
    let props: PropsRef | undefined
    for (const candidate of candidates) {
      const ref = resolvePropsForExport(ctx, candidate)
      if (ref) {
        chosen = candidate
        props = ref
        break
      }
    }
    if (!chosen) {
      // 组件导出没有命名的 props 类型接口（如 portal 的 inline PropsWithChildren 参数）：
      // 仍保留 part，props 由 props.ts 的组件函数签名参数回退展开。
      const fallback = candidates[0]
      if (!fallback) throw new Error(`gen:docs ${component} 的 part ${name} 没有可用的运行时导出`)
      chosen = fallback
    }
    const exp = ctx.byName.get(chosen)
    if (!exp) throw new Error(`gen:docs ${component} 找不到 TS 导出 ${chosen}`)
    const comment = readPartComment(ctx, exp)
    if (props) partProps.add(props.sym)
    usedValues.add(value)
    usedNames.add(name)
    parts.push({
      name,
      exportName: chosen,
      propsNames: props ? [...props.names] : [],
      description: comment.text,
      ...(comment.element !== undefined ? { element: comment.element } : {}),
      ...(options.standalone ? { standalone: true } : {}),
    })
  }

  addPart(base, main, { preferred: base })
  for (const key of Object.keys(main)) {
    const value = main[key]
    if (!framework.isPublicExportName(key, value) || usedValues.has(value)) continue
    addPart(key, value, { preferred: `${base}${key}` })
  }
  for (const name of Object.keys(runtime)) {
    if (!framework.isPublicExportName(name, runtime[name])) continue
    const value = runtime[name]
    if (usedValues.has(value)) continue
    if (usedNames.has(name)) continue
    addPart(name, value, { standalone: true, preferred: name })
  }

  return { parts, types: extractTypes(framework, ctx, partProps) }
}
