/**
 * Ark d.ts 来源文件解析与导出分类 —— gen-primitives 与 audit 模式共用。
 *
 * 三通道事实源之一：Ark 子路径 index.d.ts 导出符号按来源文件机械分类
 * （@zag-js/* 事件类型、use-* hooks、*-context 上下文、../collection 转发全部收；
 * part 组件、anatomy、namespace 排除）。类型面事实（泛型、translations）走 TypeScript checker。
 */
import fs from 'node:fs'
import path from 'node:path'

import ts from 'typescript'

import { kebabCase, pascalCase } from '@yaniverse/toolkit'

import type { PrimitiveComponent } from '../primitives-registry.ts'
import { warn } from './shared.ts'

export interface ArkExport {
  name: string
  isType: boolean
  from: string
}

export interface RootGeneric {
  param: string
  constraint: string
  defaultType: string
}

/** 非 Root 的 Ark provider 源文件（`<comp>-<part>-provider.js`） */
export function isNonRootProviderExport(entry: Pick<ArkExport, 'from'>): boolean {
  return /^\.\/.+-provider\.js$/.test(entry.from) && !/-root-provider\.js$/.test(entry.from)
}

/** Ark provider 导出名 → 公共 part key（CheckboxGroupProvider → groupProvider、TreeViewNodeProvider → nodeProvider） */
export function providerPartKey(comp: PrimitiveComponent, arkName: string): string | undefined {
  const Pascal = pascalCase(comp.name)
  if (!arkName.startsWith(Pascal) || arkName.length <= Pascal.length) return undefined
  const key = arkName.slice(Pascal.length)
  if (!/^[A-Z]/.test(key)) return undefined
  return key.charAt(0).toLowerCase() + key.slice(1)
}

/**
 * renames 双跳解析：Ark 名在 primitives 模块内的导出名。
 * 解析序：显式 renames 声明 → Hidden* keyPattern → `<Base>Props` 类型跟随（递归，BaseProps 保持 Ark 原名）。
 * keyPattern：`/Hidden(?:Input|Select)$/` 值符号短名 = 去组件前缀保剩余（TagsInputHiddenInput → HiddenInput、
 * SelectHiddenSelect → HiddenSelect、SegmentGroupItemHiddenInput → ItemHiddenInput）——zag 生态 HiddenInput/HiddenSelect
 * 恒为 form/事件载体，封装父组件内置输出，index 公共面排除（见 renderIndex），primitives 模块内恒用短名。
 */
export function moduleExportOf(comp: PrimitiveComponent, arkName: string): string | undefined {
  const direct = comp.renames?.[arkName]
  if (direct) {
    return direct
  }
  if (/Hidden(?:Input|Select)$/.test(arkName)) {
    const Pascal = pascalCase(comp.name)
    if (arkName.startsWith(Pascal)) {
      return arkName.slice(Pascal.length)
    }
  }
  if (arkName.endsWith('Props')) {
    const base = moduleExportOf(comp, arkName.slice(0, -'Props'.length))
    if (base) {
      return `${base}Props`
    }
  }
  return undefined
}

/** 解析 Ark 组件子路径 index.d.ts：导出块归一为单行后正则提取 */
export function parseArkExports(arkDist: string, comp: string): ArkExport[] {
  const file = path.join(arkDist, 'components', comp, 'index.d.ts')
  if (!fs.existsSync(file)) {
    throw new Error(`Ark 子路径不存在: @ark-ui/react/${comp} (${file})`)
  }
  const normalized = fs
    .readFileSync(file, 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\n\s*/g, ' ')
  const out: ArkExport[] = []
  const re = /export (type )?\{([^}]*)\} from '([^']+)'/g
  let m: RegExpExecArray | null = re.exec(normalized)
  while (m !== null) {
    for (const item of (m[2] ?? '').split(',')) {
      const t = item.trim()
      if (t.length === 0) continue
      const im = t.match(/^(type )?([\w$]+)(?: as ([\w$]+))?$/)
      if (!im) {
        warn(`无法解析导出项 "${t}" (${comp})`)
        continue
      }
      out.push({
        name: im[3] ?? im[2] ?? t,
        isType: Boolean(im[1]) || (m[1] ?? '') === 'type ',
        from: m[3] ?? im[2] ?? t,
      })
    }
    m = re.exec(normalized)
  }
  const starExports = normalized.match(/export \* from '[^']+'/g)
  if (starExports) {
    warn(`${comp}: 存在 star re-export（正则未展开，需人工核对）: ${starExports.join('; ')}`)
  }
  return out
}

/**
 * RefAttributes 的 DOM 元素类型名 → 默认 HTML 标签。
 * 仅作无 HTMLProps 声明时的兜底（如 json-tree-view 的转发包装件）；歧义/未知类型直接报错。
 */
const REF_ELEMENT_BY_TYPE: Record<string, string> = {
  HTMLAnchorElement: 'a',
  HTMLButtonElement: 'button',
  HTMLDivElement: 'div',
  HTMLFieldSetElement: 'fieldset',
  HTMLHRElement: 'hr',
  HTMLImageElement: 'img',
  HTMLInputElement: 'input',
  HTMLLIElement: 'li',
  HTMLLabelElement: 'label',
  HTMLLegendElement: 'legend',
  HTMLSelectElement: 'select',
  HTMLSpanElement: 'span',
  HTMLTableElement: 'table',
  HTMLTableRowElement: 'tr',
  HTMLTextAreaElement: 'textarea',
  HTMLUListElement: 'ul',
  SVGCircleElement: 'circle',
  SVGPathElement: 'path',
  SVGSVGElement: 'svg',
}

function readPartElement(file: string, comp: string, part: string): string {
  const sourceFile = ts.createSourceFile(
    file,
    fs.readFileSync(file, 'utf8'),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS,
  )
  const tags = new Set<string>()
  const refTypes = new Set<string>()
  const visit = (node: ts.Node) => {
    let name: string | undefined
    let args: readonly ts.TypeNode[] | undefined
    if (ts.isTypeReferenceNode(node)) {
      name = ts.isIdentifier(node.typeName) ? node.typeName.text : node.typeName.right.text
      args = node.typeArguments
    } else if (ts.isExpressionWithTypeArguments(node)) {
      const expression = node.expression
      name = ts.isIdentifier(expression)
        ? expression.text
        : ts.isPropertyAccessExpression(expression)
          ? expression.name.text
          : undefined
      args = node.typeArguments
    }
    if (name !== undefined && args?.length === 1) {
      const arg = args[0]
      if (
        (name === 'HTMLProps' || name === 'HTMLArkProps') &&
        arg !== undefined &&
        ts.isLiteralTypeNode(arg) &&
        ts.isStringLiteral(arg.literal)
      ) {
        tags.add(arg.literal.text)
      } else if (
        name === 'RefAttributes' &&
        arg !== undefined &&
        ts.isTypeReferenceNode(arg) &&
        ts.isIdentifier(arg.typeName)
      ) {
        refTypes.add(arg.typeName.text)
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(sourceFile)
  if (tags.size > 1) {
    throw new Error(`${comp}.${part}: Ark 声明出现多个 HTMLProps 元素：${[...tags].join(', ')}`)
  }
  const [tag] = tags
  if (tag !== undefined) return tag
  if (refTypes.size > 1) {
    throw new Error(`${comp}.${part}: Ark 声明出现多个 RefAttributes 类型：${[...refTypes].join(', ')}`)
  }
  const [refType] = refTypes
  if (refType === undefined) return 'none'
  const element = REF_ELEMENT_BY_TYPE[refType]
  if (element === undefined) {
    throw new Error(`${comp}.${part}: 无法从 Ark 声明解析元素（RefAttributes<${refType}>）`)
  }
  return element
}

/**
 * Ark 命名空间 part 元素探测：part（Ark 导出名，如 Root / Content）→ 实际输出的 HTML 标签或 none。
 *
 * 事实源：`<comp>.d.ts` 命名空间导出映射到对应组件 `.d.ts`，从 Props 继承链读取
 * `HTMLProps<'tag'>` / `HTMLArkProps<'tag'>`；无 DOM 的上下文组件得 none；转发包装件
 * 缺 HTMLProps 时回退 `RefAttributes<HTML...Element>`，解析不了即报错而非静默落 none。
 */
export function detectArkPartElements(arkDist: string, comp: string): Map<string, string> {
  const namespaceFile = path.join(arkDist, 'components', comp, `${comp}.d.ts`)
  if (!fs.existsSync(namespaceFile)) {
    throw new Error(`${comp}: Ark 命名空间声明不存在：${namespaceFile}`)
  }
  const sourceFile = ts.createSourceFile(
    namespaceFile,
    fs.readFileSync(namespaceFile, 'utf8'),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS,
  )
  const elements = new Map<string, string>()
  for (const statement of sourceFile.statements) {
    if (
      !ts.isExportDeclaration(statement) ||
      statement.isTypeOnly ||
      !statement.moduleSpecifier ||
      !ts.isStringLiteral(statement.moduleSpecifier)
    ) {
      continue
    }
    const clause = statement.exportClause
    if (!clause || !ts.isNamedExports(clause)) continue
    const specifier = statement.moduleSpecifier.text
    if (!specifier.startsWith('./') || !specifier.endsWith('.js')) continue
    const declarationFile = path.join(path.dirname(namespaceFile), `${specifier.slice(2, -3)}.d.ts`)
    if (!fs.existsSync(declarationFile)) {
      throw new Error(`${comp}: Ark 声明文件不存在：${declarationFile}`)
    }
    for (const spec of clause.elements) {
      if (spec.isTypeOnly) continue
      elements.set(spec.name.text, readPartElement(declarationFile, comp, spec.name.text))
    }
  }
  return elements
}

interface ArkProgram {
  arkDist: string
  program: ts.Program
  checker: ts.TypeChecker
}

let arkProgramCache: ArkProgram | undefined

function getArkProgram(arkDist: string): ArkProgram {
  const resolvedDist = fs.existsSync(arkDist) ? fs.realpathSync(arkDist) : arkDist
  if (arkProgramCache?.arkDist === resolvedDist) return arkProgramCache
  const componentsDir = path.join(resolvedDist, 'components')
  const rootFiles = fs
    .readdirSync(componentsDir)
    .sort()
    .flatMap((dir) => {
      const rootFile = path.join(componentsDir, dir, `${dir}-root.d.ts`)
      const namespaceFile = path.join(componentsDir, dir, `${dir}.d.ts`)
      return [...(fs.existsSync(rootFile) ? [rootFile] : []), ...(fs.existsSync(namespaceFile) ? [namespaceFile] : [])]
    })
  const program = ts.createProgram(rootFiles, {
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    noEmit: true,
    skipLibCheck: true,
    target: ts.ScriptTarget.ESNext,
  })
  arkProgramCache = { arkDist: resolvedDist, program, checker: program.getTypeChecker() }
  return arkProgramCache
}

/**
 * 泛型 Root 探测：从 Ark `<comp>-root.d.ts` 的 `RootComponentProps<T extends … = …>` 取类型参数签名。
 * 缺省先读 `RootComponentProps`，没有该导出时回退到同文件泛型 `RootProps`。
 */
export function detectRootGeneric(arkDist: string, comp: string): RootGeneric | undefined {
  const file = path.join(arkDist, 'components', comp, `${comp}-root.d.ts`)
  if (!fs.existsSync(file)) return undefined
  const source = ts.createSourceFile(
    file,
    fs.readFileSync(file, 'utf8'),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS,
  )
  const Pascal = pascalCase(comp)
  for (const name of [`${Pascal}RootComponentProps`, `${Pascal}RootProps`]) {
    const declaration = source.statements.find(
      (statement): statement is ts.TypeAliasDeclaration | ts.InterfaceDeclaration =>
        (ts.isTypeAliasDeclaration(statement) || ts.isInterfaceDeclaration(statement)) && statement.name.text === name,
    )
    const first = declaration?.typeParameters?.find((parameter) => {
      const constraint = parameter.constraint?.getText(source).trim()
      const defaultType = parameter.default?.getText(source).trim()
      return constraint !== undefined || (defaultType !== undefined && defaultType !== '{}')
    })
    if (!first) continue
    const constraint = first.constraint?.getText(source).trim()
    const defaultType = first.default?.getText(source).trim()
    if (!constraint && !defaultType) continue
    return {
      param: first.name.text,
      constraint: constraint ?? defaultType ?? '',
      defaultType: defaultType ?? constraint ?? '',
    }
  }
  return undefined
}

/**
 * translations 探测：RootProps 类型面是否接收 `translations`。
 *
 * 以类型面为准而不是 root.js 字面量——直通型 Root（popover）与转发型 Root（json-tree-view）
 * 在源码里都看不到 `"translations"`，但都从上游 Props 继承了该键；只导出 IntlTranslations
 * 但 RootProps 不接收该键的组件（tour）不会被误判。
 */
export function hasRootTranslations(arkDist: string, comp: string): boolean {
  // pnpm 的 node_modules 链接路径下 TS 模块解析找不到 Ark 的 @zag-js 依赖，统一走真实路径
  const resolvedDist = fs.existsSync(arkDist) ? fs.realpathSync(arkDist) : arkDist
  const file = path.join(resolvedDist, 'components', comp, `${comp}-root.d.ts`)
  if (!fs.existsSync(file)) return false
  const { program, checker } = getArkProgram(resolvedDist)
  const sourceFile = program.getSourceFile(file)
  if (!sourceFile) return false
  const moduleSymbol = checker.getSymbolAtLocation(sourceFile)
  if (!moduleSymbol) return false
  const rootProps = checker
    .getExportsOfModule(moduleSymbol)
    .find((symbol) => symbol.name === `${pascalCase(comp)}RootProps`)
  if (!rootProps) return false
  const type = checker.getDeclaredTypeOfSymbol(rootProps)
  return checker.getPropertyOfType(type, 'translations') !== undefined
}

const arkPartPropsCache = new WeakMap<ts.Program, Map<string, Map<string, ReadonlySet<string>>>>()

/**
 * Ark 命名空间值导出的宿主 props 键集：part 导出名（如 Input / RootProvider）→ props 键集。
 *
 * 从 `<comp>.d.ts` 命名空间导出解析组件值，取调用签名首参类型属性表（含继承的 HTMLProps）；
 * 供冲突判定与 recipe 轴交叉检查，类型事实走 TypeScript checker。
 */
export function detectArkPartProps(arkDist: string, comp: string): Map<string, ReadonlySet<string>> {
  const { arkDist: resolvedDist, program, checker } = getArkProgram(arkDist)
  let byComponent = arkPartPropsCache.get(program)
  if (!byComponent) {
    byComponent = new Map()
    arkPartPropsCache.set(program, byComponent)
  }
  const cached = byComponent.get(comp)
  if (cached) return cached
  const namespaceFile = path.join(resolvedDist, 'components', comp, `${comp}.d.ts`)
  const sourceFile = program.getSourceFile(namespaceFile)
  if (!sourceFile) {
    throw new Error(`${comp}: Ark 命名空间声明未进入类型程序：${namespaceFile}`)
  }
  const moduleSymbol = checker.getSymbolAtLocation(sourceFile)
  if (!moduleSymbol) {
    throw new Error(`${comp}: 无法解析 Ark 命名空间模块符号：${namespaceFile}`)
  }
  const result = new Map<string, ReadonlySet<string>>()
  for (const symbol of checker.getExportsOfModule(moduleSymbol)) {
    const target = symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol
    if (!(target.flags & ts.SymbolFlags.Value)) continue
    const declaration = target.valueDeclaration ?? target.declarations?.[0]
    if (!declaration) continue
    const type = checker.getTypeOfSymbolAtLocation(target, declaration)
    const signature = checker.getSignaturesOfType(type, ts.SignatureKind.Call)[0]
    const parameter = signature?.parameters[0]
    if (!parameter) continue
    const propsType = checker.getTypeOfSymbolAtLocation(parameter, declaration)
    const keys = new Set<string>()
    for (const property of propsType.getProperties()) keys.add(property.getName())
    result.set(symbol.name, keys)
  }
  byComponent.set(comp, result)
  return result
}

/**
 * 来源文件分类：part/anatomy/namespace 排除，其余（zag 事件类型、hooks、context、collection 转发）收。
 * 泛型组件额外抓 `<Comp>RootComponentProps`（detectRootGeneric 识别泛型参数用）。
 */
export function classifyExports(comp: PrimitiveComponent, exports: ArkExport[]) {
  const keep: ArkExport[] = []
  // ark Context 值 / 未映射为生成件的非 root Provider 值：keep 全名面保留不变，
  // 同时登记为成员面 extras——dot 键位 <X.Context>/<X.NodeProvider> 由 renderIndex 消费
  const contextMembers: ArkExport[] = []
  const rootComponentProps: string[] = []
  const partValueNames: string[] = []
  const warnings: string[] = []
  // providerComponents 声明的 provider 件由生成器产出（withRootProvider + 本地 Props），
  // 其 Ark 原件与 Props/BaseProps 不再进 keep，避免重名与原始基座类型外泄
  const declaredProviderFiles = new Set(
    Object.keys(comp.providerComponents ?? {}).map((part) => `${comp.name}-${kebabCase(part)}`),
  )
  for (const e of exports) {
    // Ark 的 *BaseProps 是上游组合基座，不属于公共面（keepExtra 仍可显式捞回）
    if (e.isType && e.name.endsWith('BaseProps')) continue
    const m = e.from.match(/^\.\/(.+)\.js$/)
    if (!m || m[1] === undefined) {
      keep.push(e) // '@zag-js/*'、'../collection/index.js' 等外部来源全收
      continue
    }
    const file = m[1]
    const isProvider = file.endsWith('-provider') && !file.endsWith('-root-provider')
    if (isProvider && declaredProviderFiles.has(file)) {
      // 声明为生成件后原件退出 keep，但运行时导出仍属已分类（unaccounted 校验豁免）
      if (!e.isType) partValueNames.push(e.name)
      continue
    }
    if (file.startsWith('use-') || file.endsWith('-context') || isProvider) {
      keep.push(e)
      // hooks 不进成员面：'./*-context.js' 同文件导出 Context 值与其消费 hook
      //（useAccordionContext 等），hook 保留全名面（决策：types/hooks 不占 namespace 位）
      if (!e.isType && !e.name.startsWith('use')) {
        contextMembers.push(e)
      }
      continue
    }
    // 其余 ./xxx.js 一律视为 part 文件排除；renames 命中或 Hidden* 类（无视觉纯转发）的符号捞回，RootComponentProps 类型除外
    if (e.isType && e.name.endsWith('RootComponentProps')) {
      rootComponentProps.push(e.name)
    } else if (moduleExportOf(comp, e.name) !== undefined || /Hidden(?:Input|Select)/i.test(e.name)) {
      keep.push(e)
    } else if (!e.isType) {
      partValueNames.push(e.name)
    }
  }
  const hasRootProvider = exports.some((e) => e.from === `./${comp.name}-root-provider.js`)
  return { keep, contextMembers, hasRootProvider, rootComponentProps, partValueNames, warnings }
}
