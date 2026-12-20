/**
 * 组件公开面（index.ts）：part 清单、props 类型、part 注释与 types 的唯一解析层。
 *
 * 判定不靠接口名后缀猜：运行时 import 组件模块得到 `Object.assign` 的真实引用结构，
 * TypeScript checker 再给出每个组件值的 props 类型符号与源码 JSDoc。两条线用运行时
 * 值相等对齐：
 * - 主组件 = `<ComponentDirPascalCase>` 导出；成员 part = 主对象 `Object.keys` 里的组件值；
 * - 独立组件（`standalone`）= 模块顶层导出但不在主对象上的组件值；
 * - 与主组件同一引用的 `.Root` 不重复成 part（标题用主组件名即可），真正不同的
 *   `.Root` 才保留为独立 part（标题 `Component.Root`）；
 * - part 注释/@element 来自组件目标声明的 JSDoc（Object.assign 沿第一个参数追到真实声明）；
 * - `types` 是其余公开导出的 interface/type alias 源码原文，排除各 part 的直接 props 类型
 *   与 Context/use 家族（后续单独成表）。
 */

import path from 'node:path'

import ts from 'typescript'

import { pascalCase } from '@yaniverse/toolkit'

import { isHiddenProp, isUtilityProp } from '../../src/catalog/constants.ts'
import type { ComponentProp, ComponentPropOrigin, ComponentTypeDecl } from '../../src/catalog/types.ts'
import { isOwnApi, normalizeDefaultValue } from './typedoc.ts'

const REPO_ROOT = path.resolve(import.meta.dirname, '../../../..')
const UI_ROOT = path.join(REPO_ROOT, 'packages/react/src/components/ui')
const REACT_TSCONFIG = path.join(REPO_ROOT, 'packages/react/tsconfig.json')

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

interface TsContext {
  program: ts.Program
  checker: ts.TypeChecker
}

interface ModuleContext {
  checker: ts.TypeChecker
  exports: ts.Symbol[]
  byName: Map<string, ts.Symbol>
  typeNamesBySym: Map<ts.Symbol, string[]>
  heritageProps: Map<ts.Symbol, ts.Symbol>
}

type ComponentValue = ((...args: never[]) => unknown) & Record<string, unknown>

interface PropsRef {
  sym: ts.Symbol
  names: string[]
}

let tsContext: TsContext | undefined
let reactPromise: Promise<void> | undefined
const surfaceCache = new Map<string, Promise<ComponentSurface>>()
const moduleContextCache = new Map<string, ModuleContext>()

function getTsContext(): TsContext {
  if (tsContext) return tsContext
  const configFile = ts.readConfigFile(REACT_TSCONFIG, ts.sys.readFile)
  if (configFile.error) {
    throw new Error(
      `gen:docs 读取 ${REACT_TSCONFIG} 失败：${ts.flattenDiagnosticMessageText(configFile.error.messageText, '\n')}`,
    )
  }
  const parsed = ts.parseJsonConfigFileContent(
    configFile.config,
    ts.sys,
    path.dirname(REACT_TSCONFIG),
    {},
    REACT_TSCONFIG,
  )
  const program = ts.createProgram(parsed.fileNames, parsed.options)
  tsContext = { program, checker: program.getTypeChecker() }
  return tsContext
}

async function ensureReact(): Promise<void> {
  reactPromise ??= import('react').then((react) => {
    if (!Reflect.get(globalThis, 'React')) Object.assign(globalThis, { React: react })
  })
  await reactPromise
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}

function resolveAlias(checker: ts.TypeChecker, sym: ts.Symbol): ts.Symbol {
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

/** 运行时组件值：函数（渲染器/veui/forwardRef 都返回函数）或带 $$typeof 的非 Context 对象。 */
function isComponentValue(value: unknown): value is ComponentValue {
  if (typeof value === 'function') return true
  if (typeof value !== 'object' || value === null || !('$$typeof' in value)) return false
  const type = value.$$typeof
  return (
    type !== Symbol.for('react.context') &&
    type !== Symbol.for('react.provider') &&
    type !== Symbol.for('react.consumer')
  )
}

function isDeferredName(name: string): boolean {
  return /^use[A-Z0-9]/.test(name) || /Context$/.test(name)
}

function isPublicComponentName(name: string, value: unknown): boolean {
  return /^[A-Z]/.test(name) && !isDeferredName(name) && isComponentValue(value)
}

function buildModuleContext(component: string): ModuleContext {
  const { program, checker } = getTsContext()
  const file = path.join(UI_ROOT, component, 'index.ts')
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

function getModuleContext(component: string): ModuleContext {
  const cached = moduleContextCache.get(component)
  if (cached) return cached
  const context = buildModuleContext(component)
  moduleContextCache.set(component, context)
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
  const calleeName = ts.isIdentifier(callee)
    ? callee.text
    : ts.isPropertyAccessExpression(callee)
      ? callee.name.text
      : undefined
  if (calleeName !== 'assign' || !init.arguments[0]) return undefined
  return ctx.checker.getSymbolAtLocation(init.arguments[0])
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

function resolvePropsForExport(ctx: ModuleContext, exportName: string): PropsRef | undefined {
  const exp = ctx.byName.get(exportName)
  if (!exp) return undefined
  return resolvePropsForSymbol(ctx, exp)
}

interface JsDoc {
  text: string
  tags: Map<string, string>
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

function readPartComment(ctx: ModuleContext, symbol: ts.Symbol): { text: string; element?: string } {
  const target = findDocTarget(ctx, symbol)
  const doc = readJsDoc(ctx, target)
  const element = tagValue(doc.tags, 'element')
  return element === undefined ? { text: doc.text } : { text: doc.text, element }
}

function extractTypes(ctx: ModuleContext, partProps: Set<ts.Symbol>): Record<string, ComponentTypeDecl> {
  const types = new Map<string, ComponentTypeDecl>()
  for (const exp of ctx.exports) {
    if (/^Use[A-Z0-9]/.test(exp.name) || /ContextProps$/.test(exp.name)) continue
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

export function getComponentSurface(component: string): Promise<ComponentSurface> {
  const cached = surfaceCache.get(component)
  if (cached) return cached
  const task = buildSurface(component).catch((error: unknown) => {
    surfaceCache.delete(component)
    throw error
  })
  surfaceCache.set(component, task)
  return task
}

async function buildSurface(component: string): Promise<ComponentSurface> {
  await ensureReact()
  const base = pascalCase(component)
  const modPath = path.join(UI_ROOT, component, 'index.ts')
  let runtime: Record<string, unknown>
  try {
    const loaded: unknown = await import(modPath)
    if (!isRecord(loaded)) throw new Error('模块导出不是命名空间对象')
    runtime = loaded
  } catch (error) {
    throw new Error(`gen:docs import ${modPath} 失败：${errorMessage(error)}`)
  }
  const main = runtime[base]
  if (!isComponentValue(main)) {
    throw new Error(`gen:docs ${component}/index.ts 缺少主组件导出 ${base}`)
  }
  const ctx = getModuleContext(component)
  const exportNamesByValue = new Map<unknown, string[]>()
  for (const name of Object.keys(runtime)) {
    if (!isPublicComponentName(name, runtime[name])) continue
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
      // 仍保留 part，props 由 typedoc 的组件函数签名参数回退展开（见 props.ts）。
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
      ...(comment.element ? { element: comment.element } : {}),
      ...(options.standalone ? { standalone: true } : {}),
    })
  }

  addPart(base, main, { preferred: base })
  for (const key of Object.keys(main)) {
    if (!/^[A-Z]/.test(key) || isDeferredName(key)) continue
    const value = main[key]
    if (!isComponentValue(value) || usedValues.has(value)) continue
    addPart(key, value, { preferred: `${base}${key}` })
  }
  for (const name of Object.keys(runtime)) {
    if (!isPublicComponentName(name, runtime[name])) continue
    const value = runtime[name]
    if (usedValues.has(value)) continue
    if (usedNames.has(name)) continue
    addPart(name, value, { standalone: true, preferred: name })
  }

  return { parts, types: extractTypes(ctx, partProps) }
}

/**
 * TypeScript 侧 props 兜底：typedoc 只序列化 entryPoints 导出面，部分 props 类型
 * （如 CheckboxRootProps 的 intersection）引用了未随文档序列化的本地接口/外部泛型，
 * TypeDoc JSON 里只剩 ReflectionSymbolId target。此时用同一个 checker 直接展开
 * `getPropertiesOfType`（仍按声明来源过滤 DOM/React 与 design recipe 轴，轴走 variants）。
 */
export async function extractTypeScriptProps(component: string, exportName: string): Promise<ComponentProp[]> {
  const ctx = getModuleContext(component)
  const ref = resolvePropsForExport(ctx, exportName)
  if (!ref) return []
  const type = ctx.checker.getDeclaredTypeOfSymbol(ref.sym)
  const props: ComponentProp[] = []
  for (const prop of ctx.checker.getPropertiesOfType(type)) {
    const name = prop.name
    if (isHiddenProp(name)) continue
    const ownDecl = (prop.declarations ?? []).find((decl) => isOwnApi(decl.getSourceFile().fileName))
    if (!ownDecl) continue
    const source = ownDecl.getSourceFile().fileName
    const propType = ctx.checker.getTypeOfSymbolAtLocation(prop, ownDecl)
    const doc = readJsDoc(ctx, prop)
    const defaultRaw = tagValue(doc.tags, 'defaultValue')
    const defaultValue = defaultRaw === undefined ? undefined : normalizeDefaultValue(defaultRaw)
    const since = tagValue(doc.tags, 'since')
    const deprecated = tagValue(doc.tags, 'deprecated')
    const origin: ComponentPropOrigin = source.includes('@ark-ui') ? 'ark' : source.includes('@zag-js') ? 'zag' : 'own'
    props.push({
      name,
      origin,
      type: ctx.checker.typeToString(propType, ownDecl, ts.TypeFormatFlags.NoTruncation),
      optional: (prop.flags & ts.SymbolFlags.Optional) !== 0,
      ...(defaultValue !== undefined ? { defaultValue } : {}),
      description: isUtilityProp(name) ? '' : doc.text,
      ...(since ? { since } : {}),
      ...(deprecated ? { deprecated } : {}),
    })
  }
  props.sort((a, b) => a.name.localeCompare(b.name, 'en'))
  return props
}
