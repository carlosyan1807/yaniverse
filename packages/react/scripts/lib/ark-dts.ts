/**
 * Ark d.ts 来源文件解析与导出分类 —— gen-primitives 与 audit 模式共用。
 *
 * 三通道事实源之一：Ark 子路径 index.d.ts 导出符号按来源文件机械分类
 * （@zag-js/* 事件类型、use-* hooks、*-context 上下文、../collection 转发全部收；
 * part 组件、anatomy、namespace 排除）。TS7 无 JS 编译器 API，纯文本解析。
 */
import fs from 'node:fs'
import path from 'node:path'

import type { PrimitiveComponent } from '../primitives-registry.ts'
import { warn } from './report.ts'
import { camelToKebab, kebabToPascal } from './strings.ts'

export interface ArkExport {
  name: string
  isType: boolean
  from: string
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

/**
 * translations 探测：Ark Root 的 splitProps 数组是否含 "translations" 字面量。
 *
 * d.ts 无字面量（类型经 UseXxxProps 链透传），源码文本是唯一机械事实；
 * 读 `dist/components/<name>/<name>-root.js`，命中即产出 Translations 别名。
 * 缺文件（如无 Root 槽组件）即 false，不报错。
 */
export function hasRootTranslations(arkDist: string, comp: string): boolean {
  const file = path.join(arkDist, 'components', comp, `${comp}-root.js`)
  if (!fs.existsSync(file)) return false
  return fs.readFileSync(file, 'utf8').includes('"translations"')
}

/**
 * 来源文件分类：part/anatomy/namespace 排除，其余（zag 事件类型、hooks、context、collection 转发）收。
 * collection 组件额外抓 `<Comp>RootComponentProps`（RootProps 泛型恢复 cast 需要）。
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
