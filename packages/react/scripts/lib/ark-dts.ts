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

import type { PrimitiveComponent } from '../primitives-registry.ts'
import { warn } from './report.ts'
import { camelToKebab, kebabToPascal } from './strings.ts'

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
  const Pascal = kebabToPascal(comp.name)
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
    const Pascal = kebabToPascal(comp.name)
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
 * RootProvider 是否有 DOM：Ark 的 RootProvider 分两类——
 * - **有 DOM**（d.ts `extends HTMLProps<…>`，如 scroll-area / accordion / avatar 等 42 个）：
 *   渲染根元素，根即 recipe `root` 槽载体 → withRootProvider 须注入根类（`styledPart: 'root'`）；
 * - **无 DOM**（纯 service context，浮层类 dialog / drawer / menu / popover / tooltip 等 8 个）：
 *   不渲染元素，传 className 无意义 → 不注入。
 */
export function hasDomRootProvider(arkDist: string, comp: string): boolean {
  const file = path.join(arkDist, 'components', comp, `${comp}-root-provider.d.ts`)
  if (!fs.existsSync(file)) {
    return false
  }
  return /HTMLProps</.test(fs.readFileSync(file, 'utf8'))
}

interface ArkProgram {
  arkDist: string
  program: ts.Program
  checker: ts.TypeChecker
}

let arkProgramCache: ArkProgram | undefined

function getArkProgram(arkDist: string): ArkProgram {
  if (arkProgramCache?.arkDist === arkDist) return arkProgramCache
  const componentsDir = path.join(arkDist, 'components')
  const rootFiles = fs
    .readdirSync(componentsDir)
    .sort()
    .flatMap((dir) => {
      const file = path.join(componentsDir, dir, `${dir}-root.d.ts`)
      return fs.existsSync(file) ? [file] : []
    })
  const program = ts.createProgram(rootFiles, {
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    noEmit: true,
    skipLibCheck: true,
    target: ts.ScriptTarget.ESNext,
  })
  arkProgramCache = { arkDist, program, checker: program.getTypeChecker() }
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
  const Pascal = kebabToPascal(comp)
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
    .find((symbol) => symbol.name === `${kebabToPascal(comp)}RootProps`)
  if (!rootProps) return false
  const type = checker.getDeclaredTypeOfSymbol(rootProps)
  return checker.getPropertyOfType(type, 'translations') !== undefined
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
    Object.keys(comp.providerComponents ?? {}).map((part) => `${comp.name}-${camelToKebab(part)}`),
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
