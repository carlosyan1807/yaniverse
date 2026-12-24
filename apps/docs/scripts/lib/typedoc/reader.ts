/**
 * typedoc JSON 的读取与导航。
 *
 * 这一层只回答：**有哪些根模块**（typedoc JSON 根模块及入口源文件）、**某 part 的 props
 * 反射**（按 TS 解析出的公开导出名定位接口/type alias，沿 reference target 追）、
 * **reflection id 寻址**（联合 type alias 的分支展开用）。注释解码在 `comment.ts`，
 * 类型转展示串在 `type-to-string.ts`，三者互不反向依赖。
 */

import fs from 'node:fs'

import type { JSONOutput } from 'typedoc'

import { isPlainObject } from '@yaniverse/toolkit'

import type { TypedocReader, TypedocRootModule } from '../types.ts'

/** typedoc JSON 中存在但无法定位的 reflection 引用：交给调用方决定是否回退。 */
export class UnresolvedReflectionError extends Error {}

function isRecord(value: unknown): value is Record<string, unknown> {
  return isPlainObject(value)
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
 * 按文件路径创建一个 typedoc JSON 读取器。
 *
 * 每个框架一份缓存；本模块不认识具体框架，缓存文件由 framework 提供。
 * JSON 只解析一次（gen 是单次批处理，重复解析 6MB JSON 没有收益）。
 */
export function createTypedocReader(file: string): TypedocReader {
  let rootCache: JSONOutput.ProjectReflection | undefined
  let reflectionByIdCache: Map<number, JSONOutput.SomeReflection> | undefined

  const getRoot = (): JSONOutput.ProjectReflection => {
    if (rootCache) return rootCache
    if (!fs.existsSync(file)) {
      throw new Error(`gen:docs 缺 ${file}，先跑：pnpm --filter @yaniverse/docs gen`)
    }
    rootCache = JSON.parse(fs.readFileSync(file, 'utf-8')) as JSONOutput.ProjectReflection
    return rootCache
  }

  const resolveReflectionById = (id: number): JSONOutput.SomeReflection | undefined => {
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
      visit(getRoot())
      reflectionByIdCache = map
    }
    return reflectionByIdCache.get(id)
  }

  const referencedPropsReflection = (
    reflection: JSONOutput.SomeReflection,
  ): JSONOutput.DeclarationReflection | undefined => {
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

  const findPropsReflection = (modName: string, names: readonly string[]): JSONOutput.DeclarationReflection => {
    const mod = getRoot().children?.find((m) => m.name === modName)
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
    throw new UnresolvedReflectionError(`gen:docs typedoc JSON 模块 ${modName} 未找到 props 类型：${names.join(' / ')}`)
  }

  const findComponentReflection = (modName: string, exportName: string): JSONOutput.DeclarationReflection => {
    const mod = getRoot().children?.find((m) => m.name === modName)
    if (!mod) throw new Error(`gen:docs typedoc JSON 未找到模块 ${modName}`)
    const hit = mod.children?.find((child) => child.name === exportName)
    if (!hit) throw new Error(`gen:docs typedoc JSON 模块 ${modName} 未找到组件导出 ${exportName}`)
    if (hit.kind !== 64 && hit.kind !== 32) {
      throw new Error(`gen:docs ${modName}.${exportName} 不是可展开的组件反射（kind=${hit.kind}）`)
    }
    return hit
  }

  return {
    getRoot,
    getModules: (): TypedocRootModule[] =>
      (getRoot().children ?? []).map((module) => ({
        name: module.name,
        sourceFile: (module.sources?.[0]?.fileName ?? '').replaceAll('\\', '/'),
        reflection: module,
      })),
    resolveReflectionById,
    findPropsReflection,
    findComponentReflection,
  }
}
