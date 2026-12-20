/**
 * index.ts 模板渲染与目录约定探测。
 *
 * index 三面（assign 成员面 / keep re-export 面 / 别名面）由本模块产出；
 * `<comp>-<part>.tsx` 替换件与 assign target 的文件探测同属 index 换源语义，随本模块。
 */
import fs from 'node:fs'

import type { PrimitiveComponent } from '../primitives-registry.ts'
import type { ArkExport } from './ark-dts.ts'
import { moduleExportOf } from './ark-dts.ts'
import type { TranslationsModule } from './render-primitives.ts'
import { info, warn } from './report.ts'
import { byName, camelToKebab, kebabToCamel, kebabToPascal } from './strings.ts'

/** index 自定义槽绑定：part → 替换件来源（`<comp>-<part>.tsx` 文件约定探测产物） */
export type CustomParts = Record<string, { from: string; name: string }>

export function renderIndex(
  comp: PrimitiveComponent,
  keep: ArkExport[],
  parts: string[],
  hasRootProvider: boolean,
  customParts: CustomParts,
  assignTarget: { from: string; name: string } | undefined,
  hasTranslations: boolean,
  contextMembers: ArkExport[],
  translationsModule: TranslationsModule | undefined,
) {
  const Pascal = kebabToPascal(comp.name)
  const memberParts = [
    'root',
    ...(hasRootProvider ? ['rootProvider'] : []),
    ...parts.filter((s) => s !== 'root' && s !== 'rootProvider'),
  ]
  // registry customParts 声明超出 Ark 成员面的自定义槽（非 part 自定义槽）：并入成员面，
  // 获得 assign 键 / 具名导出 / 扫描豁免的完整成员待遇
  memberParts.push(...Object.keys(comp.customParts ?? {}).filter((s) => !memberParts.includes(s)))
  // providerComponents 映射的 provider 件：生成器产出后按普通 part 同等待遇（assign 键 / 具名导出）
  memberParts.push(...Object.keys(comp.providerComponents ?? {}).filter((s) => !memberParts.includes(s)))
  // index.ts 别名覆盖（registry aliases）：显式声明的 part 换公共键名（如 helperText → HintText）；
  // 无声明时走缺省规则 Part → `${Comp}${Part}`；RootProvider 特例由具名面处理
  const partPascal = (part: string) => comp.aliases?.[part] ?? kebabToPascal(part)
  // 公共面三处一致排除（assign 成员面 / keep re-export 面 / 别名面）：
  // - Hidden* 全家族（值 + Props + BaseProps）：封装父组件内置输出，短名仅供 primitives 模块内使用
  // - omit 声明（part camelCase）：Ark 名与 `<Ark>Props` 一并退出
  const omitPascal = (comp.omit ?? []).map((s) => kebabToPascal(s))
  // omitExport：按 Ark 原名逐字压制（不 Pascal 化、不连带 Props）——用于「ark 原件留给内部、
  // 公共面换成同名收窄版」的场景；与 omit（part 语义、连带 `<Ark>Props`）区分开
  const omitExportNames = new Set(comp.omitExport ?? [])
  const isExcluded = (arkName: string) =>
    /Hidden(?:Input|Select)/.test(arkName) ||
    omitExportNames.has(arkName) ||
    omitPascal.includes(arkName) ||
    omitPascal.includes(arkName.replace(/Props$/, ''))
  const compositeMembers = memberParts
    .filter((s) => !(comp.omit ?? []).includes(s))
    .map((s) => {
      const pascal = partPascal(s)
      return {
        part: pascal,
        ...(customParts[s] ?? { from: './primitives.ts', name: kebabToPascal(s) }),
      }
    })
  const target = assignTarget ?? { from: './primitives.ts', name: 'Root' }
  // Context/Provider extras：ark context/provider 值进成员面（dot 键位 <X.Context>/<X.NodeProvider>）。
  // keep 全名面不动（全名保留，两个入口并存）；键位 = ark 原名去 Pascal 前缀，与 ark
  // namespace 实测逐字一致（TreeViewNodeProvider→NodeProvider、CheckboxGroupProvider→GroupProvider）。
  // 只进 assign 面与 import 面——不进别名面（全名 exports 已是 keep 面职责，避免重名冲突）。
  const memberPascalKeys = new Set(compositeMembers.map((m) => m.part))
  const extraMembers = contextMembers
    .filter((e) => !isExcluded(e.name))
    .map((e) => {
      const key = e.name.startsWith(Pascal) && e.name.length > Pascal.length ? e.name.slice(Pascal.length) : e.name
      return { part: key, from: './primitives.ts', name: moduleExportOf(comp, e.name) ?? e.name }
    })
    .filter(
      (e, i, arr) => e.part !== '' && !memberPascalKeys.has(e.part) && arr.findIndex((x) => x.part === e.part) === i,
    )
    .sort((a, b) => (a.name.toLowerCase() < b.name.toLowerCase() ? -1 : 1))
  const assignMembers = [...compositeMembers, ...extraMembers]
  // 目录同名厚封装与 namespace 同名：import 侧自动 as，规避模块标识符重复声明
  const targetLocal = target.name === Pascal ? `${target.name}Target` : target.name
  const lines: string[] = []
  const importBuckets: { from: string; names: string[] }[] = []
  for (const member of assignMembers) {
    let bucket = importBuckets.find((b) => b.from === member.from)
    if (!bucket) {
      bucket = { from: member.from, names: [] }
      importBuckets.push(bucket)
    }
    if (!bucket.names.includes(member.name)) {
      bucket.names.push(member.name)
    }
  }
  if (target.from !== './primitives.ts') {
    let targetBucket = importBuckets.find((b) => b.from === target.from)
    if (!targetBucket) {
      targetBucket = { from: target.from, names: [] }
      importBuckets.push(targetBucket)
    }
    // 同名厚封装：import 侧产出 `SegmentGroup as SegmentGroupTarget`
    const targetImport = target.name === Pascal ? `${target.name} as ${targetLocal}` : target.name
    if (!targetBucket.names.includes(targetImport)) {
      targetBucket.names.push(targetImport)
    }
  }
  for (const bucket of importBuckets.sort((a, b) => (a.from < b.from ? -1 : a.from > b.from ? 1 : 0))) {
    lines.push(`import { ${bucket.names.sort().join(', ')} } from '${bucket.from}'`)
  }
  lines.push('')
  lines.push('export {')
  const sortKey = (e: ArkExport) => (moduleExportOf(comp, e.name) ?? e.name).toLowerCase()
  // 复合件同名抢占：compositeOnly 槽的复合文件自带同名 Props（如 Node→TreeViewNodeProps），
  // keep 面的 ark 原名（经 renames 反转）让路，避免 Duplicate identifier
  const compositeNames = new Set<string>()
  for (const s of Object.keys(comp.customParts ?? {})) {
    const decl = comp.customParts?.[s]
    if (decl === undefined || typeof decl !== 'object' || 'binding' in decl) continue
    compositeNames.add(`${Pascal}${kebabToPascal(s)}`)
    compositeNames.add(`${Pascal}${kebabToPascal(s)}Props`)
  }
  for (const e of keep.slice().sort((a, b) => (sortKey(a) < sortKey(b) ? -1 : 1))) {
    if (isExcluded(e.name)) {
      continue
    }
    if (compositeNames.has(e.name)) {
      continue
    }
    const moduleName = moduleExportOf(comp, e.name) ?? e.name
    lines.push(
      moduleName === e.name
        ? `  ${e.isType ? 'type ' : ''}${e.name},`
        : `  ${e.isType ? 'type ' : ''}${moduleName} as ${e.name},`,
    )
  }
  lines.push("} from './primitives.ts'")
  // indexExtra：本地手写件直挂（toaster.tsx/装配附加物），成员面/别名面/Props 面一律不进
  for (const extra of comp.indexExtra ?? []) {
    lines.push(`export { ${extra.names.join(', ')} } from '${extra.from}'`)
  }
  lines.push('')
  lines.push(`export const ${Pascal} = Object.assign(${targetLocal}, {`)
  // 成员面统一保留 Root 键（含 target=Root 的自引用）：dot 表示法 <X.Root> 全组件一致可用
  // assignMembers = parts + Context/Provider extras（extras 追加在尾部，键位 ark 原名去前缀）
  for (const member of assignMembers) {
    lines.push(member.part === member.name ? `  ${member.part},` : `  ${member.part}: ${member.name},`)
  }
  // 身份面单列第三参：displayName 是制造产物的身份（DevTools 名），不是组合槽位——
  // 与 create-style-context 工厂「构造终点设名」同构；独立赋值行消失后 Root cast
  // 的 displayName 后缀（原 TS2339 补丁）随之回收，两个 cast 恢复对称
  lines.push(`}, { displayName: '${Pascal}' })`)
  lines.push('')
  lines.push('export {')
  // 语义层具名面分源：primitives 来源 part 双跳 Ark 名；复合文件来源 part 导出复合件自身名与
  // 其 Props（MenuContent / MenuContentProps）——具名面是复合件的家，裸件不再具名外泄
  const aliasExports = compositeMembers
    .filter((member) => member.from === './primitives.ts')
    .flatMap((member) => {
      // 别名一律 Xxx<Part>：不设 RootProvider 特例——保持一致（dot 键位 <X.RootProvider>
      // 保留 Root 字样，命名导出 TreeViewRootProvider/TreeViewRootProviderProps 与键位对齐）
      const alias = `${Pascal}${member.part}`
      return [
        { name: `${member.name}Props`, alias: `${alias}Props`, isType: true },
        { name: member.name, alias, isType: false },
      ]
    })
    .sort(byName)
  // Translations 别名换源：存在 translations.ts 时公共类型名指向扩展版（extends ark 原生 + 封装层文案），
  // 无扩展文件仍指向 primitives 的原生别名（零成本兼容）
  if (hasTranslations && !translationsModule) {
    aliasExports.push({ name: 'Translations', alias: `${Pascal}Translations`, isType: true })
    aliasExports.sort(byName)
  }
  for (const e of aliasExports) {
    lines.push(`  ${e.isType ? 'type ' : ''}${e.name} as ${e.alias},`)
  }
  lines.push("} from './primitives.ts'")
  if (hasTranslations && translationsModule) {
    lines.push('')
    lines.push(`export { type ${Pascal}Translations } from './translations.ts'`)
  }
  // 替换件具名面同样接 aliases：别名是公共面契约，换源只换实现不换契约；
  // 无别名（alias === 自身名，如 MenuContent / PasswordInputIndicator）产物与旧约定逐字节一致
  for (const member of compositeMembers.filter((member) => member.from !== './primitives.ts')) {
    const alias = member.part === 'RootProvider' ? `${Pascal}Provider` : `${Pascal}${member.part}`
    const suffix = alias === member.name ? '' : ` as ${alias}`
    lines.push('')
    lines.push(`export { type ${member.name}Props${suffix}, ${member.name}${suffix} } from '${member.from}'`)
  }
  lines.push('')
  if (assignTarget) {
    // 同名厚封装 / 薄封装升格（xxx.tsx / xxx-root.tsx）：Props 名即公共 Props 名，无需 as
    lines.push(
      assignTarget.name === Pascal
        ? `export { type ${Pascal}Props } from '${assignTarget.from}'`
        : `export { type ${assignTarget.name}Props as ${Pascal}Props } from '${assignTarget.from}'`,
    )
  } else {
    // target=Root（含 collection 四件）：根 Props 单一来源 primitives，纯 re-export 直连——
    // ComponentProps 推断会把 typeof 泛型签名蒸发为约束实例，且 interface/type 两条腿是 TS2312 兜底，整体退役
    lines.push(`export { type RootProps as ${Pascal}Props } from './primitives.ts'`)
  }
  return `${lines.join('\n')}\n`
}

/** 约定探测：目录内 `<comp>-<part>.tsx` 替换件与 assign target（显式声明只供 element 与意图；*.legacy.tsx / stories 静默排除） */
export function detectComposites(
  comp: PrimitiveComponent,
  memberParts: string[],
  dir: string,
): {
  customParts: CustomParts
  assignTarget: { from: string; name: string } | undefined
} {
  const files = fs.existsSync(dir) ? fs.readdirSync(dir) : []
  const customParts: CustomParts = {}
  for (const part of memberParts) {
    const file = `${comp.name}-${camelToKebab(part)}.tsx`
    if (!files.includes(file)) continue
    customParts[part] = { from: `./${file}`, name: kebabToPascal(`${comp.name}-${camelToKebab(part)}`) }
    // 探测兜底正常工作；显式声明是一等公民——root 换源属 assign target 探测语义，不提示
    if (part !== 'root' && !comp.customParts?.[part] && comp.providerComponents?.[part] === undefined) {
      info(`${comp.name}: ${part} 替换件由文件探测接管（${file}）`)
    }
  }
  // assign target 探测优先级：目录同名 `<comp>.tsx`（厚位正名）> `<comp>-root.tsx`（薄封装升格首层）> 裸 Root
  // （复合根显式声明与 `<comp>-composite.tsx` 存量分支已退役：薄升格定案后零消费，0040 M6.1/M7）
  const assignTarget = files.includes(`${comp.name}.tsx`)
    ? { from: `./${comp.name}.tsx`, name: kebabToPascal(comp.name) }
    : files.includes(`${comp.name}-root.tsx`)
      ? { from: `./${comp.name}-root.tsx`, name: kebabToPascal(`${comp.name}-root`) }
      : undefined
  // 命中约定命名但 part 不在成员面的文件 → 软警告（疑似拼写错误或待注册槽），不阻断；同名主文件豁免
  for (const f of files) {
    if (
      f === `${comp.name}.tsx` ||
      !f.startsWith(`${comp.name}-`) ||
      !f.endsWith('.tsx') ||
      f.endsWith('.legacy.tsx') ||
      f.endsWith('.stories.tsx') ||
      f.endsWith('.test.tsx')
    ) {
      continue
    }
    const part = f.slice(comp.name.length + 1, -'.tsx'.length)
    const partCamel = kebabToCamel(part)
    if (!memberParts.includes(partCamel) && !customParts[partCamel]) {
      warn(`${comp.name}: 探测到未识别的复合文件 ${f}（${part} 不在成员面）`)
    }
  }
  return { customParts, assignTarget }
}
