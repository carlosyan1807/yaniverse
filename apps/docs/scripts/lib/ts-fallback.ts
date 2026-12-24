/**
 * TypeScript props 兜底：TypeDoc JSON 引用无法展开时，用同一 checker 展开 props，
 * 并负责联合 props 候选合并与失败诊断。
 */

import ts from 'typescript'

import type { ComponentProp } from '#/lib/loaders/components/types.ts'
import { compareText, sortUnionMembers } from '#/lib/order.ts'

import { normalizeDefaultValue } from './comment.ts'
import { createComponentProp, finalizeComponentProps } from './prop-model.ts'
import { getModuleContext, readJsDoc, resolveAlias, resolvePropsForExport, tagValue } from './ts-project.ts'
import type { ComponentFramework, TypeScriptModuleContext } from './types.ts'

function symbolLocation(symbol: ts.Symbol): string {
  const declaration = symbol.valueDeclaration ?? symbol.declarations?.[0]
  if (!declaration) return '(未找到声明)'
  const sourceFile = declaration.getSourceFile()
  const position = sourceFile.getLineAndCharacterOfPosition(declaration.getStart(sourceFile))
  return `${sourceFile.fileName}:${position.line + 1}`
}

/** 解析失败时的候选类型清单：列出公开导出类型名与声明位置，避免只给一句“无法解析”。 */
function describeTypeCandidates(ctx: TypeScriptModuleContext): string {
  const entries: string[] = []
  for (const [symbol, names] of ctx.typeNamesBySym) {
    const declaration = symbol.declarations?.find(
      (decl) => ts.isInterfaceDeclaration(decl) || ts.isTypeAliasDeclaration(decl),
    )
    const location = declaration ? symbolLocation(symbol) : '(未找到声明)'
    entries.push(`${names.join('/')} @ ${location}`)
  }
  entries.sort(compareText)
  return entries.length > 0 ? entries.join(', ') : '无'
}

function renderTsType(ctx: TypeScriptModuleContext, type: ts.Type, declaration: ts.Declaration): string {
  const flags = ts.TypeFormatFlags.NoTruncation
  if (!type.isUnion()) return ctx.checker.typeToString(type, declaration, flags)

  const booleanLiterals = type.types.filter((part) => (part.flags & ts.TypeFlags.BooleanLiteral) !== 0)
  const otherParts = type.types.filter((part) => (part.flags & ts.TypeFlags.BooleanLiteral) === 0)
  const members: string[] = []

  if (booleanLiterals.length > 0) {
    const names = booleanLiterals.map((part) => ctx.checker.typeToString(part, declaration, flags))
    if (names.includes('true') && names.includes('false')) members.push('boolean')
    else members.push(...names)
  }
  for (const part of otherParts) {
    const text = ctx.checker.typeToString(part, declaration, flags)
    const callable = part.getCallSignatures().length > 0 || part.getConstructSignatures().length > 0
    members.push(callable && text.includes('=>') && !text.startsWith('(') ? `(${text})` : text)
  }

  return sortUnionMembers(members).join(' | ')
}

/** 没有命名 props 类型时的兜底：从组件值的调用/构造签名取 props 参数类型。 */
function signaturePropsTypes(ctx: TypeScriptModuleContext, symbol: ts.Symbol): ts.Type[] | undefined {
  const target = resolveAlias(ctx.checker, symbol)
  const declaration =
    target.valueDeclaration ??
    target.declarations?.find(
      (decl) => ts.isVariableDeclaration(decl) || ts.isFunctionDeclaration(decl) || ts.isClassDeclaration(decl),
    )
  if (!declaration) return undefined
  const type = ctx.checker.getTypeOfSymbolAtLocation(target, declaration)
  const paramTypes: ts.Type[] = []
  const visited = new Set<ts.Type>()
  let sawSignature = false
  const visit = (ty: ts.Type): void => {
    if (visited.has(ty)) return
    visited.add(ty)
    for (const signature of [...ty.getCallSignatures(), ...ty.getConstructSignatures()]) {
      sawSignature = true
      const parameter = signature.getParameters()[0]
      if (!parameter) continue
      const parameterDecl = parameter.valueDeclaration ?? parameter.declarations?.[0] ?? declaration
      const parameterType = ctx.checker.getTypeOfSymbolAtLocation(parameter, parameterDecl)
      if (!paramTypes.includes(parameterType)) paramTypes.push(parameterType)
    }
    if (ty.isUnionOrIntersection()) {
      for (const part of ty.types) visit(part)
    }
  }
  visit(type)
  return sawSignature ? paramTypes : undefined
}

interface TsPropCandidate {
  symbol: ts.Symbol
  declaration: ts.Declaration
}

function isInformativeTsType(type: ts.Type): boolean {
  if ((type.flags & (ts.TypeFlags.Never | ts.TypeFlags.Undefined)) !== 0) return false
  if (type.isUnion()) return type.types.some((part) => isInformativeTsType(part))
  return true
}

function collectTsPropCandidates(
  framework: ComponentFramework,
  ctx: TypeScriptModuleContext,
  type: ts.Type,
  groups: Map<string, TsPropCandidate[]>,
  seen: Set<ts.Type>,
): void {
  if (seen.has(type)) return
  seen.add(type)
  // 联合类型逐个分支收集，再按名字合并；交集直接 getPropertiesOfType 已合并。
  if (type.isUnion()) {
    for (const part of type.types) collectTsPropCandidates(framework, ctx, part, groups, seen)
    return
  }
  for (const prop of ctx.checker.getPropertiesOfType(type)) {
    const ownDecl = (prop.declarations ?? []).find(
      (decl) => framework.classifySource(decl.getSourceFile().fileName) !== undefined,
    )
    if (!ownDecl) continue
    const list = groups.get(prop.name) ?? []
    list.push({ symbol: prop, declaration: ownDecl })
    groups.set(prop.name, list)
  }
}

function pickTsPropCandidate(ctx: TypeScriptModuleContext, candidates: readonly TsPropCandidate[]): TsPropCandidate {
  const [first, ...rest] = candidates
  if (!first) throw new Error('gen:docs TS props 候选为空')
  const score = (candidate: TsPropCandidate): number => {
    const type = ctx.checker.getTypeOfSymbolAtLocation(candidate.symbol, candidate.declaration)
    const doc = readJsDoc(ctx, candidate.symbol)
    return (isInformativeTsType(type) ? 100 : 0) + (doc.text !== '' || doc.tags.size > 0 ? 1 : 0)
  }
  let best = first
  let bestScore = score(best)
  for (const candidate of rest) {
    const candidateScore = score(candidate)
    if (candidateScore > bestScore) {
      best = candidate
      bestScore = candidateScore
    }
  }
  return best
}

/**
 * TypeScript 侧 props 兜底：typedoc 只序列化 entryPoints 导出面，部分 props 类型
 * （如 CheckboxRootProps 的 intersection）引用了未随文档序列化的本地接口/外部泛型，
 * TypeDoc JSON 里只剩 ReflectionSymbolId target。此时用同一个 checker 直接展开
 * `getPropertiesOfType`（仍按声明来源过滤 DOM/框架标准面与 design recipe 轴，轴走 variants）。
 */
export function extractTypeScriptProps(
  framework: ComponentFramework,
  component: string,
  exportName: string,
): ComponentProp[] {
  const ctx = getModuleContext(framework, component)
  const exp = ctx.byName.get(exportName)
  if (!exp) {
    throw new Error(`gen:docs ${component}.${exportName} 不在 TypeScript 模块导出中，无法回退 props`)
  }
  const ref = resolvePropsForExport(ctx, exportName)
  const propTypes = ref ? [ctx.checker.getDeclaredTypeOfSymbol(ref.sym)] : signaturePropsTypes(ctx, exp)
  if (!propTypes) {
    throw new Error(
      `gen:docs ${component}.${exportName} 无法从 TypeScript 解析 props：既没有命名的 props 类型，也没有可用的组件签名；组件声明 ${symbolLocation(exp)}；候选类型 ${describeTypeCandidates(ctx)}`,
    )
  }
  const groups = new Map<string, TsPropCandidate[]>()
  const seen = new Set<ts.Type>()
  for (const type of propTypes) collectTsPropCandidates(framework, ctx, type, groups, seen)
  const props: ComponentProp[] = []
  for (const [name, candidates] of groups) {
    const chosen = pickTsPropCandidate(ctx, candidates)
    const source = chosen.declaration.getSourceFile().fileName
    const origin = framework.classifySource(source)
    if (!origin) continue
    const propType = ctx.checker.getTypeOfSymbolAtLocation(chosen.symbol, chosen.declaration)
    const doc = readJsDoc(ctx, chosen.symbol)
    const defaultRaw = tagValue(doc.tags, 'defaultValue')
    const defaultValue = defaultRaw === undefined ? undefined : normalizeDefaultValue(defaultRaw)
    const since = tagValue(doc.tags, 'since')
    const deprecated = tagValue(doc.tags, 'deprecated')
    const built = createComponentProp({
      name,
      origin,
      type: renderTsType(ctx, propType, chosen.declaration),
      optional: candidates.some((candidate) => (candidate.symbol.flags & ts.SymbolFlags.Optional) !== 0),
      ...(defaultValue !== undefined ? { defaultValue } : {}),
      description: doc.text,
      ...(since ? { since } : {}),
      ...(deprecated ? { deprecated } : {}),
    })
    if (built) props.push(built)
  }
  return finalizeComponentProps(props, `gen:docs ${component}.${exportName} props`)
}
