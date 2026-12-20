/**
 * TypeScript 公开面底层：program/module context、props 类型符号解析、JSDoc 读取与
 * TS props 兜底。框架专属路径、运行时守卫与来源分类都从 ComponentFramework 传入，
 * 本模块不认识 React 或 Vue。
 */

import path from 'node:path'

import ts from 'typescript'

import type { ComponentProp, ComponentTypeDecl } from '../../src/catalog/types.ts'
import { createComponentProp, finalizeComponentProps } from './component-prop.ts'
import type { ComponentFramework } from './component-surface.ts'
import { normalizeDefaultValue } from './typedoc.ts'

export interface ModuleContext {
  checker: ts.TypeChecker
  exports: ts.Symbol[]
  byName: Map<string, ts.Symbol>
  typeNamesBySym: Map<ts.Symbol, string[]>
  heritageProps: Map<ts.Symbol, ts.Symbol>
}

export interface PropsRef {
  sym: ts.Symbol
  names: string[]
}

interface TsContext {
  program: ts.Program
  checker: ts.TypeChecker
}

interface JsDoc {
  text: string
  tags: Map<string, string>
}

const tsContexts = new Map<ComponentFramework, TsContext>()
const moduleContextCaches = new Map<ComponentFramework, Map<string, ModuleContext>>()

function getTsContext(framework: ComponentFramework): TsContext {
  const cached = tsContexts.get(framework)
  if (cached) return cached
  const configFile = ts.readConfigFile(framework.tsconfigPath, ts.sys.readFile)
  if (configFile.error) {
    throw new Error(
      `gen:docs 读取 ${framework.tsconfigPath} 失败：${ts.flattenDiagnosticMessageText(configFile.error.messageText, '\n')}`,
    )
  }
  const parsed = ts.parseJsonConfigFileContent(
    configFile.config,
    ts.sys,
    path.dirname(framework.tsconfigPath),
    {},
    framework.tsconfigPath,
  )
  if (parsed.errors.length > 0) {
    const messages = parsed.errors
      .map((diagnostic) => ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n'))
      .join('\n')
    throw new Error(`gen:docs 解析 ${framework.tsconfigPath} 失败：\n${messages}`)
  }
  const program = ts.createProgram(parsed.fileNames, parsed.options)
  const context = { program, checker: program.getTypeChecker() }
  tsContexts.set(framework, context)
  return context
}

export function resolveAlias(checker: ts.TypeChecker, sym: ts.Symbol): ts.Symbol {
  let current = sym
  const seen = new Set<ts.Symbol>()
  while ((current.flags & ts.SymbolFlags.Alias) !== 0 && !seen.has(current)) {
    seen.add(current)
    try {
      current = checker.getAliasedSymbol(current)
    } catch {
      break
    }
  }
  return current
}

function walk(node: ts.Node, visit: (node: ts.Node) => void): void {
  visit(node)
  ts.forEachChild(node, (child) => walk(child, visit))
}

function unwrapExpression(node: ts.Expression): ts.Expression {
  let current = node
  while (
    ts.isParenthesizedExpression(current) ||
    ts.isAsExpression(current) ||
    ts.isTypeAssertionExpression(current) ||
    ts.isSatisfiesExpression(current) ||
    ts.isNonNullExpression(current)
  ) {
    current = current.expression
  }
  return current
}

function buildModuleContext(framework: ComponentFramework, component: string): ModuleContext {
  const { program, checker } = getTsContext(framework)
  const file = path.join(framework.componentDir, component, 'index.ts')
  const sourceFile = program.getSourceFile(file)
  if (!sourceFile) throw new Error(`gen:docs TS program 未包含 ${file}`)
  const moduleSymbol = checker.getSymbolAtLocation(sourceFile)
  if (!moduleSymbol) throw new Error(`gen:docs 找不到模块符号 ${file}`)
  const exports = checker.getExportsOfModule(moduleSymbol)
  const byName = new Map(exports.map((symbol) => [symbol.name, symbol]))
  const typeNamesBySym = new Map<ts.Symbol, string[]>()
  const heritageProps = new Map<ts.Symbol, ts.Symbol>()

  for (const exp of exports) {
    const target = resolveAlias(checker, exp)
    if ((target.flags & (ts.SymbolFlags.Interface | ts.SymbolFlags.TypeAlias)) !== 0) {
      const names = typeNamesBySym.get(target) ?? []
      names.push(exp.name)
      typeNamesBySym.set(target, names)
    }
    if ((target.flags & ts.SymbolFlags.Interface) === 0) continue
    for (const decl of target.declarations ?? []) {
      if (!ts.isInterfaceDeclaration(decl)) continue
      for (const clause of decl.heritageClauses ?? []) {
        for (const heritageType of clause.types) {
          walk(heritageType, (node) => {
            if (!ts.isTypeQueryNode(node)) return
            const componentSymbol = checker.getSymbolAtLocation(node.exprName)
            if (!componentSymbol) return
            const componentTarget = resolveAlias(checker, componentSymbol)
            if (!heritageProps.has(componentTarget)) heritageProps.set(componentTarget, target)
          })
        }
      }
    }
  }

  return { checker, exports, byName, typeNamesBySym, heritageProps }
}

export function getModuleContext(framework: ComponentFramework, component: string): ModuleContext {
  let cache = moduleContextCaches.get(framework)
  if (!cache) {
    cache = new Map<string, ModuleContext>()
    moduleContextCaches.set(framework, cache)
  }
  const cached = cache.get(component)
  if (cached) return cached
  const context = buildModuleContext(framework, component)
  cache.set(component, context)
  return context
}

function isObjectType(type: ts.Type): type is ts.ObjectType {
  return (type.flags & ts.TypeFlags.Object) !== 0
}

function isTypeReference(type: ts.ObjectType): type is ts.TypeReference {
  return (type.objectFlags & ts.ObjectFlags.Reference) !== 0
}

function collectTypeSymbols(type: ts.Type, out: ts.Symbol[], seen: Set<ts.Type>): void {
  if (seen.has(type)) return
  seen.add(type)
  const symbol = type.getSymbol()
  if (symbol) out.push(symbol)
  if (type.aliasSymbol) out.push(type.aliasSymbol)
  if (type.isUnionOrIntersection()) {
    for (const part of type.types) collectTypeSymbols(part, out, seen)
  }
  if (isObjectType(type) && isTypeReference(type)) {
    for (const arg of type.typeArguments ?? []) collectTypeSymbols(arg, out, seen)
  }
}

function findNamedProps(ctx: ModuleContext, symbols: readonly ts.Symbol[]): PropsRef | undefined {
  for (const symbol of symbols) {
    const resolved = resolveAlias(ctx.checker, symbol)
    const names = ctx.typeNamesBySym.get(resolved)
    if (names) return { sym: resolved, names }
  }
  return undefined
}

function findNamedPropsInType(ctx: ModuleContext, type: ts.Type): PropsRef | undefined {
  const symbols: ts.Symbol[] = []
  collectTypeSymbols(type, symbols, new Set())
  return findNamedProps(ctx, symbols)
}

function findPropsFromType(ctx: ModuleContext, type: ts.Type, fallback: ts.Node): PropsRef | undefined {
  const direct = findNamedPropsInType(ctx, type)
  if (direct) return direct

  const paramTypes: ts.Type[] = []
  const visited = new Set<ts.Type>()
  const visit = (ty: ts.Type): void => {
    if (visited.has(ty)) return
    visited.add(ty)
    for (const sig of [...ty.getCallSignatures(), ...ty.getConstructSignatures()]) {
      const param = sig.getParameters()[0]
      if (!param) continue
      const paramDecl = param.valueDeclaration ?? param.declarations?.[0] ?? fallback
      paramTypes.push(ctx.checker.getTypeOfSymbolAtLocation(param, paramDecl))
    }
    if (ty.isUnionOrIntersection()) {
      for (const part of ty.types) visit(part)
    }
  }
  visit(type)
  for (const paramType of paramTypes) {
    const ref = findNamedPropsInType(ctx, paramType)
    if (ref) return ref
  }
  return undefined
}

function namedProps(ctx: ModuleContext, symbol: ts.Symbol): PropsRef | undefined {
  return findNamedProps(ctx, [symbol])
}

/** 变量声明若形如 `Object.assign(target, ...)`，返回第一个参数的符号。 */
function objectAssignTarget(ctx: ModuleContext, declaration: ts.VariableDeclaration): ts.Symbol | undefined {
  if (!declaration.initializer) return undefined
  const init = unwrapExpression(declaration.initializer)
  if (!ts.isCallExpression(init)) return undefined
  const callee = unwrapExpression(init.expression)
  if (!ts.isPropertyAccessExpression(callee)) return undefined
  if (!ts.isIdentifier(callee.expression) || callee.expression.text !== 'Object') return undefined
  if (callee.name.text !== 'assign') return undefined
  const target = init.arguments[0]
  if (!target) return undefined
  return ctx.checker.getSymbolAtLocation(target)
}

/**
 * 解析组件值（导出符号 / 变量）的 props 类型符号。
 *
 * 1. 类型上的调用/构造签名（含 ComponentType 联合）参数类型里带名字的符号；
 * 2. `interface XProps extends ComponentProps<typeof X>` 的 heritage 映射；
 * 3. 变量初始化器沿 `Object.assign(target, ...)` 的第一个参数继续找（Chip/Table/Tabs
 *    这类带显式类型注解的组装体，签名被别名吞掉时靠真实 target 的 heritage 命中）。
 */
function resolvePropsForSymbol(
  ctx: ModuleContext,
  symbol: ts.Symbol,
  seen: Set<ts.Symbol> = new Set(),
): PropsRef | undefined {
  const target = resolveAlias(ctx.checker, symbol)
  const direct = namedProps(ctx, target)
  if (direct) return direct
  if (seen.has(target)) return undefined
  seen.add(target)

  const decl =
    target.valueDeclaration ??
    target.declarations?.find(
      (d) => ts.isVariableDeclaration(d) || ts.isFunctionDeclaration(d) || ts.isClassDeclaration(d),
    )
  if (decl) {
    const type = ctx.checker.getTypeOfSymbolAtLocation(target, decl)
    const fromType = findPropsFromType(ctx, type, decl)
    if (fromType) return fromType
  }

  const heritage = ctx.heritageProps.get(target)
  if (heritage) {
    const ref = namedProps(ctx, heritage)
    if (ref) return ref
  }

  for (const declaration of target.declarations ?? []) {
    if (!ts.isVariableDeclaration(declaration) || !declaration.initializer) continue
    const argSymbol = objectAssignTarget(ctx, declaration)
    if (argSymbol) {
      const ref = resolvePropsForSymbol(ctx, argSymbol, seen)
      if (ref) return ref
    }
    const init = unwrapExpression(declaration.initializer)
    if (ts.isIdentifier(init)) {
      const initSymbol = ctx.checker.getSymbolAtLocation(init)
      if (initSymbol) {
        const ref = resolvePropsForSymbol(ctx, initSymbol, seen)
        if (ref) return ref
      }
    }
  }
  return undefined
}

export function resolvePropsForExport(ctx: ModuleContext, exportName: string): PropsRef | undefined {
  const exp = ctx.byName.get(exportName)
  if (!exp) return undefined
  return resolvePropsForSymbol(ctx, exp)
}

function symbolLocation(symbol: ts.Symbol): string {
  const declaration = symbol.valueDeclaration ?? symbol.declarations?.[0]
  if (!declaration) return '(未找到声明)'
  const sourceFile = declaration.getSourceFile()
  const position = sourceFile.getLineAndCharacterOfPosition(declaration.getStart(sourceFile))
  return `${sourceFile.fileName}:${position.line + 1}`
}

/** 解析失败时的候选类型清单：列出公开导出类型名与声明位置，避免只给一句“无法解析”。 */
function describeTypeCandidates(ctx: ModuleContext): string {
  const entries: string[] = []
  for (const [symbol, names] of ctx.typeNamesBySym) {
    const declaration = symbol.declarations?.find(
      (decl) => ts.isInterfaceDeclaration(decl) || ts.isTypeAliasDeclaration(decl),
    )
    const location = declaration ? symbolLocation(symbol) : '(未找到声明)'
    entries.push(`${names.join('/')} @ ${location}`)
  }
  entries.sort((left, right) => left.localeCompare(right, 'en'))
  return entries.length > 0 ? entries.join(', ') : '无'
}

function readJsDoc(ctx: ModuleContext, symbol: ts.Symbol): JsDoc {
  const text = ts.displayPartsToString(symbol.getDocumentationComment(ctx.checker)).trim()
  const tags = new Map<string, string>()
  for (const tag of symbol.getJsDocTags(ctx.checker)) {
    if (tags.has(tag.name)) continue
    tags.set(
      tag.name,
      (tag.text ?? [])
        .map((part) => part.text)
        .join('')
        .trim(),
    )
  }
  return { text, tags }
}

function tagValue(tags: ReadonlyMap<string, string>, name: string): string | undefined {
  const value = tags.get(name)
  return value === undefined || value === '' ? undefined : value
}

function symbolHasDocs(ctx: ModuleContext, symbol: ts.Symbol): boolean {
  const doc = readJsDoc(ctx, symbol)
  return doc.text !== '' || doc.tags.size > 0
}

/** 沿组装体第一个参数找到真正挂 JSDoc 的组件声明（Object.assign 本身没有注释）。 */
function findDocTarget(ctx: ModuleContext, symbol: ts.Symbol, seen: Set<ts.Symbol> = new Set()): ts.Symbol {
  const target = resolveAlias(ctx.checker, symbol)
  if (seen.has(target)) return target
  seen.add(target)

  // Object.assign 组装体：优先真实组件声明上的 JSDoc（index.ts 包装注释可能只说明装配面，
  // 没有 @element，或与组件自身语义重复）；目标声明完全没有注释时才退回包装声明。
  let fallbackTarget: ts.Symbol | undefined
  for (const declaration of target.declarations ?? []) {
    if (!ts.isVariableDeclaration(declaration)) continue
    const argSymbol = objectAssignTarget(ctx, declaration)
    if (!argSymbol) continue
    const resolved = findDocTarget(ctx, argSymbol, seen)
    if (symbolHasDocs(ctx, resolved)) return resolved
    fallbackTarget ??= resolved
  }
  if (symbolHasDocs(ctx, target)) return target
  return fallbackTarget ?? target
}

export function readPartComment(ctx: ModuleContext, symbol: ts.Symbol): { text: string; element?: string } {
  const target = findDocTarget(ctx, symbol)
  const doc = readJsDoc(ctx, target)
  const element = doc.tags.get('element')
  return element === undefined ? { text: doc.text } : { text: doc.text, element }
}

/**
 * 公开类型源码收集契约（`react.json` 的 `types` 段）：
 * - 范围：index.ts 的公开导出（含 re-export 别名）中的 interface/type alias，
 *   不以来源分类过滤；index.ts 是文档面的边界。
 * - 排除：调用方通过 `isDeferredTypeName` 排除 Context/use 家族，`partProps` 排除
 *   各 part 的直接 props 类型符号（别名指向同一符号时一并排除）。
 * - 键：公开导出名；`code`：声明原文，不做语法重组或重命名。
 * - 合并声明：同一符号有多个 interface/type alias 声明时，按声明顺序用空行拼接，
 *   不静默只取第一个。
 * - 空声明跳过；结果按导出名 en 排序。
 */
export function extractTypeDeclarations(
  ctx: ModuleContext,
  partProps: ReadonlySet<ts.Symbol>,
  isDeferredTypeName: (name: string) => boolean,
): Record<string, ComponentTypeDecl> {
  const types = new Map<string, ComponentTypeDecl>()
  for (const exp of ctx.exports) {
    if (isDeferredTypeName(exp.name)) continue
    const target = resolveAlias(ctx.checker, exp)
    if (partProps.has(target)) continue
    if ((target.flags & (ts.SymbolFlags.Interface | ts.SymbolFlags.TypeAlias)) === 0) continue
    const declarations = (target.declarations ?? []).filter(
      (decl): decl is ts.InterfaceDeclaration | ts.TypeAliasDeclaration =>
        ts.isInterfaceDeclaration(decl) || ts.isTypeAliasDeclaration(decl),
    )
    if (declarations.length === 0) continue
    const code = declarations
      .map((decl) => decl.getText(decl.getSourceFile()).trim())
      .filter((text) => text !== '')
      .join('\n\n')
    if (code !== '') types.set(exp.name, { code })
  }
  return Object.fromEntries([...types.entries()].sort(([left], [right]) => left.localeCompare(right, 'en')))
}

/** 没有命名 props 类型时的兜底：从组件值的调用/构造签名取 props 参数类型。 */
function signaturePropsTypes(ctx: ModuleContext, symbol: ts.Symbol): ts.Type[] | undefined {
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
  ctx: ModuleContext,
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

function pickTsPropCandidate(ctx: ModuleContext, candidates: readonly TsPropCandidate[]): TsPropCandidate {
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
  const ref = resolvePropsForSymbol(ctx, exp)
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
      type: ctx.checker.typeToString(propType, chosen.declaration, ts.TypeFormatFlags.NoTruncation),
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
