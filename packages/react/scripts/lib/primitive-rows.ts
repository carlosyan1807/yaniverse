import { pascalCase } from '@yaniverse/toolkit'

import type { PrimitiveComponent } from '../primitives-registry.ts'
import type { ArkExport, RootGeneric } from './ark-dts.ts'
import { isNonRootProviderExport, providerPartKey } from './ark-dts.ts'

/**
 * 组件文案接入形态：`<comp>/translations.ts` 存在即生效（ark 封装件的 Root 注入 withTranslations）。
 * - `section`：ConfigProvider 分节键（组件名 camelCase，与 config/context.ts 的分节一一对应）
 * - `fallback`：缺省表导出名（`<comp>Translations`，与自创组件同名约定）
 */
export interface TranslationsModule {
  section: string
  fallback: string
}

export type PrimitiveRowRole = 'root' | 'rootProvider' | 'part' | 'providerAlias'

export type PrimitiveWrapper = 'withProvider' | 'withContext' | 'withRootProvider' | 'alias' | 'none'

export type PrimitivePropsKind = 'inferred' | 'generic' | 'alias' | 'none'

export type PrimitiveSource =
  | { kind: 'ark'; part: string }
  | { kind: 'factory'; element: string }
  | { kind: 'local'; name: string }

/**
 * primitives 的一条导出值行：渲染器只按行发射，不再自行判定 wrapper/来源/槽位/Props 形态。
 * 四要素：exportName（导出名）、wrapper（包装函数）、source（Ark.Part / 工厂元素 / 本地别名）、slot（recipe 槽）。
 */
export interface PrimitiveRow {
  role: PrimitiveRowRole
  /** camelCase part key：JSDoc 注释/元素登记查找键，也是配方槽默认名 */
  part: string
  exportName: string
  wrapper: PrimitiveWrapper
  source: PrimitiveSource
  slot?: string
  /** 实际输出 HTML 标签（Ark 探测或自定义占位元素）；none 表示无 DOM。绑定别名行无注释，不填 */
  element?: string
  /** withContext/withProvider 的 omitKeys 冲突裁决键集 */
  omitKeys: string[]
  /** 泛型显式 RootProps/RootProviderProps 的 Omit 键集 */
  propsOmitKeys: string[]
  props: PrimitivePropsKind
  /** Root 的 withTranslations 接入信息 */
  i18n?: TranslationsModule
  /** 是否在导出值上方发射 partComments JSDoc（绑定别名行不发射） */
  emitComment: boolean
}

export interface PrimitiveRows {
  /** primitives 模块公共 re-export 清单（不含 IntlTranslations） */
  keep: ArkExport[]
  collectionKeep: ArkExport[]
  bulkArkKeep: ArkExport[]
  /** 与 re-export 同在 StyleContext 之前的 Ark 非 Root provider 本地别名行 */
  preludeRows: PrimitiveRow[]
  /** StyleContext 之后的值导出行：RootProvider（有则）→ Root → parts */
  valueRows: PrimitiveRow[]
  /** Props 声明行顺序：RootProvider → Root → 推导 part Props → 绑定 Props 别名 */
  propsRows: PrimitiveRow[]
  wrappers: ReadonlySet<PrimitiveWrapper>
  usesArk: boolean
  generic: RootGeneric | undefined
}

export interface ResolvePrimitiveRowsInput {
  comp: PrimitiveComponent
  keep: ArkExport[]
  parts: string[]
  hasRootProvider: boolean
  domRootProvider: boolean
  generic: RootGeneric | undefined
  arkParts: ReadonlySet<string>
  arkElements: ReadonlyMap<string, string>
  /** 集中策略放行的 recipe/宿主冲突键：Ark part alias → 须织入的 omitKeys */
  arkCollisionKeys: ReadonlyMap<string, readonly string[]>
  translationsModule: TranslationsModule | undefined
}

/**
 * 把 providerParts / providerComponents / customParts 的值行语义合并为统一 PrimitiveRow：
 * - 默认 part：withContext（providerParts 命中则 withProvider）+ Ark.Part / ark.element 占位
 * - providerComponents：withRootProvider(Ark.Part, { styledPart: slot })
 * - customParts binding：本地别名行（props 复用目标槽类型）；compositeOnly：不产行
 * - Ark 非 Root provider 值：保留本地常量别名（不包装），Props 仍随 keep re-export
 */
export function resolvePrimitiveRows({
  comp,
  keep,
  parts,
  hasRootProvider,
  domRootProvider,
  generic,
  arkParts,
  arkElements,
  arkCollisionKeys,
  translationsModule,
}: ResolvePrimitiveRowsInput): PrimitiveRows {
  const elementOfArk = (arkPart: string): string => {
    const element = arkElements.get(arkPart)
    if (element === undefined) {
      throw new Error(`${comp.name}: 未探测到 Ark part ${arkPart} 的输出元素`)
    }
    return element
  }
  const collisionKeysFor = (arkPart: string): string[] => [...(arkCollisionKeys.get(arkPart) ?? [])]

  const collectionKeep = keep.filter((entry) => entry.from === '../collection/index.js')
  const arkKeep = keep.filter((entry) => entry.from !== '../collection/index.js')
  const providerAliasExports = arkKeep.filter((entry) => !entry.isType && isNonRootProviderExport(entry))
  const bulkArkKeep = arkKeep.filter((entry) => !providerAliasExports.includes(entry))
  const preludeRows: PrimitiveRow[] = providerAliasExports.flatMap((entry) => {
    const part = providerPartKey(comp, entry.name)
    if (!part) return []
    const source: PrimitiveSource = { kind: 'ark', part: pascalCase(part) }
    return [
      {
        role: 'providerAlias',
        part,
        exportName: entry.name,
        wrapper: 'none',
        source,
        element: elementOfArk(source.part),
        omitKeys: [],
        propsOmitKeys: [],
        props: 'none',
        emitComment: true,
      },
    ]
  })

  const valueRows: PrimitiveRow[] = []
  if (hasRootProvider) {
    valueRows.push({
      role: 'rootProvider',
      part: 'rootProvider',
      exportName: 'RootProvider',
      wrapper: 'withRootProvider',
      source: { kind: 'ark', part: 'RootProvider' },
      ...(domRootProvider ? { slot: 'root' } : {}),
      element: elementOfArk('RootProvider'),
      omitKeys: [],
      propsOmitKeys: generic ? collisionKeysFor('RootProvider') : [],
      props: generic ? 'generic' : 'inferred',
      emitComment: true,
    })
  }

  const hasRootPart = parts.includes('root')
  const rootWrapper = generic || hasRootPart ? 'withProvider' : 'withRootProvider'
  valueRows.push({
    role: 'root',
    part: 'root',
    exportName: 'Root',
    wrapper: rootWrapper,
    source: { kind: 'ark', part: 'Root' },
    ...(rootWrapper === 'withProvider' ? { slot: 'root' } : {}),
    element: elementOfArk('Root'),
    omitKeys: collisionKeysFor('Root'),
    propsOmitKeys: generic ? collisionKeysFor('Root') : [],
    props: generic ? 'generic' : 'inferred',
    ...(translationsModule ? { i18n: translationsModule } : {}),
    emitComment: true,
  })

  for (const part of parts.filter((item) => item !== 'root' && item !== 'rootProvider')) {
    const PascalPart = pascalCase(part)
    const providerSlot = comp.providerComponents?.[part]
    if (providerSlot !== undefined) {
      valueRows.push({
        role: 'part',
        part,
        exportName: PascalPart,
        wrapper: 'withRootProvider',
        source: { kind: 'ark', part: PascalPart },
        slot: providerSlot,
        element: elementOfArk(PascalPart),
        omitKeys: collisionKeysFor(PascalPart),
        propsOmitKeys: [],
        props: 'inferred',
        emitComment: true,
      })
      continue
    }
    const customPart = comp.customParts?.[part]
    if (customPart !== undefined && typeof customPart === 'object') {
      if ('binding' in customPart) {
        valueRows.push({
          role: 'part',
          part,
          exportName: PascalPart,
          wrapper: 'alias',
          source: { kind: 'local', name: pascalCase(customPart.binding) },
          omitKeys: [],
          propsOmitKeys: [],
          props: 'alias',
          emitComment: false,
        })
      }
      // compositeOnly：纯复合槽，primitives 不产值/类型
      continue
    }
    const wrapper = comp.providerParts?.includes(part) ? 'withProvider' : 'withContext'
    const source: PrimitiveSource = arkParts.has(part)
      ? { kind: 'ark', part: PascalPart }
      : { kind: 'factory', element: typeof customPart === 'string' ? customPart : 'div' }
    const omitKeys = source.kind === 'ark' ? collisionKeysFor(source.part) : []
    valueRows.push({
      role: 'part',
      part,
      exportName: PascalPart,
      wrapper,
      source,
      slot: part,
      element: source.kind === 'ark' ? elementOfArk(source.part) : source.element,
      omitKeys,
      propsOmitKeys: [],
      props: 'inferred',
      emitComment: true,
    })
  }

  const propsRows: PrimitiveRow[] = []
  for (const row of valueRows) {
    if (row.role === 'rootProvider' || row.role === 'root') propsRows.push(row)
  }
  for (const row of valueRows) {
    if (row.role === 'part' && row.props === 'inferred') propsRows.push(row)
  }
  for (const row of valueRows) {
    if (row.role === 'part' && row.props === 'alias') propsRows.push(row)
  }

  const wrappers = new Set<PrimitiveWrapper>(['withContext'])
  for (const row of valueRows) {
    if (row.wrapper === 'withProvider' || row.wrapper === 'withRootProvider' || row.wrapper === 'withContext') {
      wrappers.add(row.wrapper)
    }
  }
  const usesArk = valueRows.some((row) => row.source.kind === 'factory')

  return {
    keep,
    collectionKeep,
    bulkArkKeep,
    preludeRows,
    valueRows,
    propsRows,
    wrappers,
    usesArk,
    generic,
  }
}
