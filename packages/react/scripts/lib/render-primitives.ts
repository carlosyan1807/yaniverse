/**
 * primitives.ts 模板渲染 —— 值导出先行 + ComponentProps 反推一行成型。
 *
 * 推导形态：props 类型由工厂从宿主 ComponentProps + recipe 轴闭包推导，primitives 反推一行成型，
 * Ark 具名 Props 探测（arkPropTypeOf / propBaseOf / partPropsOverrides）与 HTMLArkProps 拼装整体退役；
 * 普通件反推一行只需 ComponentProps，collection 件保留泛型显式段（RootProps<T> 不可反推）。
 */
import type { PrimitiveComponent } from '../primitives-registry.ts'
import type { ArkExport } from './ark-dts.ts'
import { isNonRootProviderExport, moduleExportOf, providerPartKey } from './ark-dts.ts'
import { byName, kebabToPascal } from './strings.ts'

/**
 * 组件文案接入形态：`<comp>/translations.ts` 存在即生效（ark 封装件的 Root 注入 withTranslations）。
 * - `section`：ConfigProvider 分节键（组件名 camelCase，与 config/context.ts 的分节一一对应）
 * - `fallback`：缺省表导出名（`<comp>Translations`，与自创组件同名约定）
 */
export interface TranslationsModule {
  section: string
  fallback: string
}

export function renderPrimitives(
  comp: PrimitiveComponent,
  keep: ArkExport[],
  parts: string[],
  hasRootProvider: boolean,
  domRootProvider: boolean,
  arkParts: ReadonlySet<string>,
  hasTranslations: boolean,
  hasVariants: boolean,
  intlTypeName: string | undefined,
  translationsModule: TranslationsModule | undefined,
) {
  const Pascal = kebabToPascal(comp.name)
  const hasRootPart = parts.includes('root')
  const providerParts = new Set(comp.providerParts ?? [])
  // RootProps<T> 约束名：缺省 CollectionItem（listbox/combobox/select），tree-view 的 ark 签名是 TreeNode
  const itemType = comp.collectionItem ?? 'CollectionItem'
  const lines: string[] = ['"use client"', '']
  const pascalPart = (part: string) => kebabToPascal(part)
  const emitPartComment = (part: string) => {
    const description = comp.partComments?.[part]
    const element = comp.partElements?.[part]
    if (!description && !element) return
    if (!description) {
      lines.push(`/** @element ${element} */`)
      return
    }
    lines.push('/**')
    for (const line of description.split('\n')) lines.push(` * ${line}`.trimEnd())
    lines.push(' *', ` * @element ${element ?? 'none'}`, ' */')
  }
  // 冲突裁决登记（registry 条目 collisions 字段）：resolution 'recipe' 条目驱动 omitKeys 织入
  const withCollisionKeys = (interfaceName: string): string[] =>
    (comp.collisions ?? [])
      .filter((entry) => entry.resolution === 'recipe' && entry.interfaceName === interfaceName)
      .flatMap((entry) => entry.keys)

  const customDeclOf = (part: string) => comp.customParts?.[part]
  const isObjectDecl = (part: string) => {
    const decl = customDeclOf(part)
    return decl !== undefined && typeof decl === 'object'
  }
  const generatedPartEntries = parts.filter((part) => part !== 'root' && part !== 'rootProvider' && !isObjectDecl(part))
  const bindingPartEntries = parts.filter((part) => {
    const decl = customDeclOf(part)
    return decl !== undefined && typeof decl === 'object' && 'binding' in decl
  })
  const isCollectionExport = (e: ArkExport) => e.from === '../collection/index.js'
  const collectionKeep = keep.filter(isCollectionExport)
  const arkKeep = keep.filter((e) => !isCollectionExport(e))
  const collectionImportLines = comp.collection
    ? [
        "import type { ComponentProps, JSX } from 'react'",
        '',
        `import type { ${Pascal}RootComponentProps, ${Pascal}RootProviderProps } from '@ark-ui/react/${comp.name}'`,
        '',
        `import type { ${Pascal}Parts, ${Pascal}VariantProps } from '@yaniverse/design/recipes'`,
        `import { ${comp.recipe} } from '@yaniverse/design/recipes'`,
        '',
        `import type { ${itemType} } from '../../collection/index.ts'`,
      ]
    : ["import type { ComponentProps } from 'react'", '', `import { ${comp.recipe} } from '@yaniverse/design/recipes'`]
  lines.push(`import { ${Pascal} } from '@ark-ui/react/${comp.name}'`, ...collectionImportLines, '')
  // compositeOnly 纯复合槽不产占位件，不计入 ark import 需求
  const needsArk = (s: string) => {
    if (arkParts.has(s) || s === 'root' || s === 'rootProvider') return false
    if (comp.providerComponents?.[s] !== undefined) return false
    const decl = comp.customParts?.[s]
    return !(decl !== undefined && typeof decl === 'object' && !('binding' in decl))
  }
  if (parts.some(needsArk)) {
    lines.push("import { ark } from '@ark-ui/react/factory'")
  }
  // collection 件的泛型显式段仍写 part 通道；普通件反推一行不出现 WithPartChannels
  if (comp.collection) {
    lines.push("import type { WithPartChannels } from '#/components/shared/index.ts'")
  }
  const internalValues = ['createPartAttrs', 'createStyleContext', ...(translationsModule ? ['withTranslations'] : [])]
  // 双源类型源命中时，IntlTranslations 需进本模块作用域（keep 面的 re-export 不引入局部标识符）
  if (hasTranslations && intlTypeName) {
    lines.push(`import type { ${intlTypeName} } from '@ark-ui/react/${comp.name}'`)
  }
  lines.push(`import { ${internalValues.join(', ')} } from '#/components/shared/index.ts'`)
  if (translationsModule) {
    lines.push(`import { ${translationsModule.fallback} } from './translations.ts'`)
  }
  lines.push('')
  const emitExportBlock = (entries: ArkExport[], from: string) => {
    if (entries.length === 0) return
    lines.push('export {')
    for (const e of entries.slice().sort(byName)) {
      const alias = moduleExportOf(comp, e.name)
      lines.push(
        alias ? `  ${e.isType ? 'type ' : ''}${e.name} as ${alias},` : `  ${e.isType ? 'type ' : ''}${e.name},`,
      )
    }
    lines.push(`} from '${from}'`)
  }
  emitExportBlock(collectionKeep, '../../collection/index.ts')
  // 未声明为生成 part 的非 Root Provider 值：从 Ark bulk re-export 摘出，改发带 JSDoc 的本地别名
  // （typedoc 从本地声明取注释；Ark 无 @element；其 Props 类型仍随 bulk re-export 保留原名）
  const providerAliasValues = arkKeep.filter((e) => !e.isType && isNonRootProviderExport(e))
  const bulkArkKeep = arkKeep.filter((e) => !providerAliasValues.includes(e))
  if (collectionKeep.length > 0 && bulkArkKeep.length > 0) lines.push('')
  emitExportBlock(bulkArkKeep, `@ark-ui/react/${comp.name}`)
  for (const e of providerAliasValues) {
    const part = providerPartKey(comp, e.name)
    if (!part) continue
    emitPartComment(part)
    lines.push(`export const ${e.name} = ${Pascal}.${kebabToPascal(part)}`)
  }
  lines.push('')
  // 按需解构包装器（createStyleContext 返回序：withRootProvider → withProvider → withContext）
  const usedWrappers = new Set(['withContext'])
  if (!hasRootPart || hasRootProvider) usedWrappers.add('withRootProvider')
  if (Object.keys(comp.providerComponents ?? {}).length > 0) usedWrappers.add('withRootProvider')
  if (hasRootPart || comp.collection) usedWrappers.add('withProvider')
  // useStyleContext / usePartProps 恒解构并导出（primitives 域内，不进 index）：扩展件与本目录替换件
  // 用它读 StyleContext；usePartProps 用于「手动消费 part 时的 classNames / styles 通道合并」
  // （sidebar/primitives.ts 手写件同款先例）。不进公共面是因为 53 个组件同名导出会在根桶 `export *` 冲突
  lines.push(
    `const { ${['withRootProvider', 'withProvider', 'withContext'].filter((w) => usedWrappers.has(w)).join(', ')}, useStyleContext, usePartProps } = createStyleContext(${comp.recipe})`,
  )
  lines.push('')
  lines.push('export { useStyleContext, usePartProps }')
  lines.push('')
  // 值导出先行：推导形态下 props 反推 interface 引用 typeof 值。
  // 冲突键第三参：recipe 轴与宿主原生 props 同名时（如 HTML input 的 size），
  // 传键集让工厂 Omit 宿主声明、recipe 轴接管（登记表见 registry 条目 collisions 字段）
  const omitKeysOption = (interfaceName: string) => {
    const keys = withCollisionKeys(interfaceName)
    return keys.length > 0 ? `, [${keys.map((key) => `'${key}'`).join(', ')}] as const` : ''
  }
  if (hasRootProvider) {
    emitPartComment('rootProvider')
    // 有 DOM 的 RootProvider：根即 recipe root 槽载体 → 注入根类（无 DOM 的浮层类不传）
    const styledPartOption = domRootProvider ? ", { styledPart: 'root' }" : ''
    if (comp.collection) {
      // 泛型恢复 cast：ark 侧 RootProvider 是泛型签名，withRootProvider 推导会把 T 实例化成默认；
      // 公共面经 cast 拿回 <T>。displayName 由 getComponentName 设置，聚合 identity 折叠进 index.ts
      lines.push(
        `export const RootProvider = withRootProvider(${Pascal}.RootProvider${styledPartOption}) as (<T extends ${itemType} = ${itemType}>(`,
        '  props: RootProviderProps<T>,',
        ') => JSX.Element)',
      )
    } else {
      lines.push(`export const RootProvider = withRootProvider(${Pascal}.RootProvider${styledPartOption})`)
    }
  }
  // translations.ts 接入：Root 走 withTranslations 注入三级链，RootProvider 不包（zag 从 machine 取值）
  const withI18n = (base: string) =>
    translationsModule
      ? `withTranslations(${base}, '${translationsModule.section}', ${translationsModule.fallback})`
      : base
  emitPartComment('root')
  if (comp.collection) {
    // 泛型恢复 cast 同 RootProvider；i18n 时 withTranslations 包裹推导产物后整体 cast。
    // 基类取 ark 原件：translations.ts 要 extends 本类型，经我们的 Root 取型会成环（TS2310）
    lines.push(
      `export const Root = ${withI18n(`withProvider(${Pascal}.Root, 'root')`)} as (<T extends ${itemType} = ${itemType}>(`,
      'props: RootProps<T>,',
      ') => JSX.Element)',
    )
  } else if (hasRootPart) {
    lines.push(`export const Root = ${withI18n(`withProvider(${Pascal}.Root, 'root')`)}`)
  } else {
    // recipe 无 root 槽（如 tooltip/tour）：Root 明确不接槽，仅提供样式上下文
    lines.push(`export const Root = ${withI18n(`withRootProvider(${Pascal}.Root)`)}`)
  }
  for (const part of parts.filter((s) => s !== 'root' && s !== 'rootProvider')) {
    const PascalPart = kebabToPascal(part)
    const providerSlot = comp.providerComponents?.[part]
    if (providerSlot !== undefined) {
      emitPartComment(part)
      lines.push(
        `export const ${PascalPart} = withRootProvider(${Pascal}.${PascalPart}, { styledPart: '${providerSlot}' })`,
      )
      continue
    }
    const customPart = comp.customParts?.[part]
    // binding 形态：槽复用另一槽的绑定件（材料即目标件，无包装；样式走目标槽，无 recipe 槽要求）
    if (customPart !== undefined && typeof customPart === 'object') {
      if ('binding' in customPart) {
        lines.push(`export const ${PascalPart} = ${kebabToPascal(customPart.binding)}`)
      }
      // compositeOnly 形态：纯复合槽，实现全在复合文件，primitives 不产出（index 经文件探测换源）
      continue
    }
    emitPartComment(part)
    const wrap = providerParts.has(part) ? 'withProvider' : 'withContext'
    // 非 Ark part 的自定义槽（registry customParts 声明）：无 Ark 符号可包，占位 ark 元素接样式上下文
    const element = customPart ?? 'div'
    const target = arkParts.has(part) ? `${Pascal}.${PascalPart}` : `ark.${element}`
    lines.push(`export const ${PascalPart} = ${wrap}(${target}, '${part}'${omitKeysOption(`${PascalPart}Props`)})`)
  }
  lines.push('')
  // 公共 props 面：普通件从包装产物反查一行成型（推导含宿主完整 props——含 PolymorphicProps 的
  // asChild——加 recipe 轴与 part 通道）；collection 件泛型段不可反推，保留显式拼装。
  if (comp.collection) {
    if (hasRootProvider) {
      const providerKeys = withCollisionKeys('RootProviderProps')
      const providerBase =
        providerKeys.length > 0
          ? `Omit<${Pascal}RootProviderProps<T>, ${providerKeys.map((key) => `'${key}'`).join(' | ')}>`
          : `${Pascal}RootProviderProps<T>`
      const ext = [providerBase, ...(hasVariants ? [`${Pascal}VariantProps`] : []), `WithPartChannels<${Pascal}Parts>`]
      lines.push(
        `export interface RootProviderProps<T extends ${itemType} = ${itemType}> extends ${ext.join(',\n  ')} {}`,
      )
    }
    const rootKeys = withCollisionKeys('RootProps')
    const rootBase =
      rootKeys.length > 0
        ? `Omit<${Pascal}RootComponentProps<T>, ${rootKeys.map((key) => `'${key}'`).join(' | ')}>`
        : `${Pascal}RootComponentProps<T>`
    const rootExt = [rootBase, ...(hasVariants ? [`${Pascal}VariantProps`] : []), `WithPartChannels<${Pascal}Parts>`]
    lines.push(`export interface RootProps<T extends ${itemType} = ${itemType}> extends ${rootExt.join(',\n  ')} {}`)
  } else {
    if (hasRootProvider) {
      lines.push('export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}')
    }
    lines.push('export interface RootProps extends ComponentProps<typeof Root> {}')
  }
  // part 公共面反推一行；recipe 轴挂全 part（工厂闭包统一注入），冲突键由 omitKeys 摘宿主声明
  for (const part of generatedPartEntries) {
    lines.push(`export interface ${pascalPart(part)}Props extends ComponentProps<typeof ${pascalPart(part)}> {}`)
  }
  // binding 槽（如 avatar groupCount → root）没有独立实现，Props 直接复用目标槽类型。
  for (const part of bindingPartEntries) {
    const decl = customDeclOf(part)
    if (decl !== undefined && typeof decl === 'object' && 'binding' in decl) {
      lines.push(`export type ${pascalPart(part)}Props = ${pascalPart(decl.binding)}Props`)
    }
  }
  lines.push('')
  // 自定义槽/复合件的 CSS 选择器锚（data-scope/data-part 静态对象）；复合文件按需展开
  lines.push(`export const partAttrs = createPartAttrs(${comp.recipe}, '${comp.name}')`)
  lines.push('')
  if (hasTranslations) {
    // 基类取 ark 原件（`Ark.Root` 而非我们的 Root）：translations.ts 要 extends 本类型，
    // 而我们的 Root 是 withTranslations 包装产物、其 RootProps 由 ComponentProps<typeof Root> 反查——
    // 经 Root 取型会让「translations.ts → Translations → RootProps → Root → fallback 实参」成环（TS2310）
    const source = intlTypeName ?? `NonNullable<ComponentProps<typeof ${Pascal}.Root>['translations']>`
    lines.push(
      hasVariants ? `export interface Translations extends ${source} {}` : `export type Translations = ${source}`,
    )
  }
  return `${lines.join('\n')}\n`
}
