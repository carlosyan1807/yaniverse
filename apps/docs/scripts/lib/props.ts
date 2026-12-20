/**
 * props 类型反射 → props 清单。
 *
 * 接口直接从 named props 反射取；type alias（如 Kbd 的联合分支）递归展开后按名字合并：
 * 同名分支优先「有信息量」的类型（非 never/undefined），optional 任一分支可选即标可选。
 * 这是 typedoc reflection 的解码，不参与 part/types 归属判断——那部分在 component-surface.ts。
 */

import type { JSONOutput } from 'typedoc'

import { isHiddenProp, isUtilityProp } from '../../src/catalog/constants.ts'
import type { ComponentProp, ComponentPropOrigin } from '../../src/catalog/types.ts'
import { typeToString } from './type-to-string.ts'
import {
  findComponentReflection,
  findPropsReflection,
  getReflectionTarget,
  isDeclarationReflection,
  isOwnApi,
  readComment,
  resolveReflectionById,
} from './typedoc.ts'

function originOf(fileName: string): ComponentPropOrigin {
  if (fileName.includes('@ark-ui')) return 'ark'
  if (fileName.includes('@zag-js')) return 'zag'
  return 'own'
}

/** typedoc 反射里有未序列化的引用（未导出的本地接口/外部泛型）：交给 TS checker 兜底。 */
export class UnresolvedPropsError extends Error {}

function isInformativeType(type: JSONOutput.SomeType | undefined): boolean {
  if (!type) return false
  if (type.type === 'intrinsic') return type.name !== 'never' && type.name !== 'undefined'
  if (type.type === 'union') return (type.types ?? []).some((part) => isInformativeType(part))
  return true
}

function hasCommentContent(prop: JSONOutput.DeclarationReflection): boolean {
  const comment = prop.comment ?? prop.signatures?.[0]?.comment
  return Boolean(comment && ((comment.summary?.length ?? 0) > 0 || (comment.blockTags?.length ?? 0) > 0))
}

function scoreProp(prop: JSONOutput.DeclarationReflection): number {
  return (isInformativeType(prop.type) ? 100 : 0) + (hasCommentContent(prop) ? 1 : 0)
}

function pickCandidate(candidates: readonly JSONOutput.DeclarationReflection[]): JSONOutput.DeclarationReflection {
  const [first, ...rest] = candidates
  if (!first) throw new Error('gen:docs props 候选为空')
  let best = first
  let bestScore = scoreProp(best)
  for (const candidate of rest) {
    const score = scoreProp(candidate)
    if (score > bestScore) {
      best = candidate
      bestScore = score
    }
  }
  return best
}

function collectPropReflections(
  reflection: JSONOutput.SomeReflection,
  groups: Map<string, JSONOutput.DeclarationReflection[]>,
  seen: Set<JSONOutput.SomeReflection>,
): number {
  if (seen.has(reflection)) return 0
  seen.add(reflection)

  if (reflection.variant === 'reference') {
    const target = getReflectionTarget(reflection)
    if (typeof target !== 'number') {
      throw new UnresolvedPropsError(`gen:docs props 别名 ${reflection.name} 的 target 不是 reflection id`)
    }
    const resolved = resolveReflectionById(target)
    if (!resolved) throw new UnresolvedPropsError(`gen:docs props 别名 ${reflection.name} 找不到 target #${target}`)
    return collectPropReflections(resolved, groups, seen)
  }
  if (!isDeclarationReflection(reflection)) {
    throw new UnresolvedPropsError(`gen:docs 无法从反射 ${reflection.name}（kind=${reflection.kind}）展开 props`)
  }
  if (reflection.kind === 256) {
    for (const prop of reflection.children ?? []) {
      const list = groups.get(prop.name) ?? []
      list.push(prop)
      groups.set(prop.name, list)
    }
    return 1
  }
  if (reflection.kind === 64) {
    const parameter = reflection.signatures?.[0]?.parameters?.[0]
    if (!parameter) return 1
    return collectFromType(parameter.type, groups, seen, reflection.name)
  }
  if (reflection.kind === 2097152) {
    return collectFromType(reflection.type, groups, seen, reflection.name)
  }
  if (reflection.children && reflection.children.length > 0) {
    for (const prop of reflection.children) {
      const list = groups.get(prop.name) ?? []
      list.push(prop)
      groups.set(prop.name, list)
    }
    return 1
  }
  throw new UnresolvedPropsError(`gen:docs 无法从反射 ${reflection.name}（kind=${reflection.kind}）展开 props`)
}

function collectFromType(
  type: JSONOutput.SomeType | undefined,
  groups: Map<string, JSONOutput.DeclarationReflection[]>,
  seen: Set<JSONOutput.SomeReflection>,
  where: string,
): number {
  if (!type) throw new UnresolvedPropsError(`gen:docs props 类型 ${where} 缺少 type`)
  if (type.type === 'union' || type.type === 'intersection') {
    let count = 0
    for (const part of type.types ?? []) count += collectFromType(part, groups, seen, where)
    if (count === 0) throw new Error(`gen:docs props 联合类型 ${where} 没有可展开的分支`)
    return count
  }
  if (type.type === 'reference') {
    const target = type.target
    if (typeof target === 'number') {
      const resolved = resolveReflectionById(target)
      if (!resolved) throw new UnresolvedPropsError(`gen:docs props 类型 ${where} 找不到 target #${target}`)
      return collectPropReflections(resolved, groups, seen)
    }
    // 外部泛型（如 portal 参数的 React.PropsWithChildren<{ portal?: ... }>）从类型实参展开；
    // 外部工具类型里由库声明的成员（children）不在本模块反射里，不臆造。
    const args = type.typeArguments ?? []
    if (args.length === 0) {
      throw new UnresolvedPropsError(`gen:docs props 类型 ${where} 引用了外部类型 ${type.name ?? ''}，无法展开 props`)
    }
    let count = 0
    for (const arg of args) count += collectFromType(arg, groups, seen, where)
    if (count === 0) throw new UnresolvedPropsError(`gen:docs props 类型 ${where} 的外部泛型没有可展开的参数`)
    return count
  }
  if (type.type === 'reflection') {
    if (!type.declaration) throw new UnresolvedPropsError(`gen:docs props 类型 ${where} 的 reflection 缺少 declaration`)
    return collectPropReflections(type.declaration, groups, seen)
  }
  // 非对象类型（字面量/内置/数组等）在联合分支里没有 props 贡献
  return 1
}

function collectPropGroups(
  modName: string,
  propsNames: readonly string[],
  inlineExportName?: string,
): Map<string, JSONOutput.DeclarationReflection[]> {
  const reflection =
    propsNames.length > 0
      ? findPropsReflection(modName, propsNames)
      : findComponentReflection(modName, inlineExportName ?? '')
  const groups = new Map<string, JSONOutput.DeclarationReflection[]>()
  collectPropReflections(reflection, groups, new Set())
  return groups
}

/** 一个 part 的 props（不含变体轴，轴由 recipe variants 提供）。 */
export function extractProps(
  modName: string,
  propsNames: readonly string[],
  inlineExportName?: string,
): ComponentProp[] {
  const groups = collectPropGroups(modName, propsNames, inlineExportName)
  const props: ComponentProp[] = []
  for (const [name, rawCandidates] of groups) {
    if (isHiddenProp(name)) continue
    const candidates = rawCandidates.filter((prop) => isOwnApi(prop.sources?.[0]?.fileName ?? ''))
    if (candidates.length === 0) continue
    const chosen = pickCandidate(candidates)
    const source = chosen.sources?.[0]?.fileName ?? ''
    const { description, deprecated, since, default: defaultValue } = readComment(chosen)
    const optional = candidates.some((prop) => prop.flags?.isOptional ?? false)
    props.push({
      name,
      origin: originOf(source),
      type: typeToString(chosen.type),
      optional,
      ...(defaultValue !== undefined ? { defaultValue } : {}),
      description: isUtilityProp(name) ? '' : description,
      ...(since ? { since } : {}),
      ...(deprecated ? { deprecated } : {}),
    })
  }
  props.sort((a, b) => a.name.localeCompare(b.name, 'en'))
  return props
}

/** 变体轴的展示类型：从承载 recipe 的 part props 反射里取（boolean / 字面量联合）。 */
export function extractAxisTypes(
  modName: string,
  partsPropsNames: readonly (readonly string[])[],
  axisNames: ReadonlySet<string>,
): Record<string, string> {
  for (const propsNames of partsPropsNames) {
    if (propsNames.length === 0) continue
    const groups = collectPropGroups(modName, propsNames)
    const types: Record<string, string> = {}
    for (const [name, candidates] of groups) {
      if (!axisNames.has(name)) continue
      types[name] = typeToString(pickCandidate(candidates).type)
    }
    if (Object.keys(types).length > 0) return types
  }
  return {}
}
