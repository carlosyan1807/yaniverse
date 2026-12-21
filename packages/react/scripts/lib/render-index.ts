/**
 * index.ts 模板渲染 —— 消费已解析的成员面（来自 primitives 行 + 目录替换件），只负责发射与 index 侧导出规则。
 *
 * 文件探测、compositeOnly 校验与 composite 输出告警在 index-pipeline.ts；
 * 本模块不再读取目录，也不重新推导成员列表。
 */
import { pascalCase } from '@yaniverse/toolkit'

import type { PrimitiveComponent } from '../primitives-registry.ts'
import type { ArkExport } from './ark-dts.ts'
import { moduleExportOf } from './ark-dts.ts'
import type { TranslationsModule } from './primitive-rows.ts'
import { byName } from './shared.ts'

/** index 成员：part 为公共键（已应用 aliases），name/from 为实际来源符号与模块 */
export interface IndexMember {
  part: string
  from: string
  name: string
}

export function renderIndex(
  comp: PrimitiveComponent,
  keep: ArkExport[],
  compositeMembers: IndexMember[],
  assignTarget: { from: string; name: string } | undefined,
  hasTranslations: boolean,
  contextMembers: ArkExport[],
  translationsModule: TranslationsModule | undefined,
) {
  const Pascal = pascalCase(comp.name)
  // 公共面三处一致排除（assign 成员面 / keep re-export 面 / 别名面）：
  // - Hidden* 全家族（值 + Props + BaseProps）：封装父组件内置输出，短名仅供 primitives 模块内使用
  // - omit 声明（part camelCase）：Ark 名与 `<Ark>Props` 一并退出
  const omitPascal = (comp.omit ?? []).map((s) => pascalCase(s))
  // omitExport：按 Ark 原名逐字压制（不 Pascal 化、不连带 Props）——用于「ark 原件留给内部、
  // 公共面换成同名收窄版」的场景；与 omit（part 语义、连带 `<Ark>Props`）区分开
  const omitExportNames = new Set(comp.omitExport ?? [])
  const isExcluded = (arkName: string) =>
    /Hidden(?:Input|Select)/.test(arkName) ||
    omitExportNames.has(arkName) ||
    omitPascal.includes(arkName) ||
    omitPascal.includes(arkName.replace(/Props$/, ''))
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
    compositeNames.add(`${Pascal}${pascalCase(s)}`)
    compositeNames.add(`${Pascal}${pascalCase(s)}Props`)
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
    // target=Root（含泛型组件）：根 Props 单一来源 primitives，纯 re-export 直连——
    // ComponentProps 推断会把 typeof 泛型签名蒸发为约束实例，且 interface/type 两条腿是 TS2312 兜底，整体退役
    lines.push(`export { type RootProps as ${Pascal}Props } from './primitives.ts'`)
  }
  return `${lines.join('\n')}\n`
}
