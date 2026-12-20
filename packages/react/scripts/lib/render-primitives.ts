/**
 * primitives.ts 模板渲染 —— 只按 PrimitiveRow 发射。
 *
 * 行解析（导出名 / wrapper / 来源 / 槽位 / Props 形态）由 primitive-rows.ts 完成；
 * 本模块只负责 import 面、注释与模板拼装，不再自行判定 part 的包装方式。
 */
import { pascalCase } from '@yaniverse/toolkit'

import type { PrimitiveComponent } from '../primitives-registry.ts'
import type { ArkExport } from './ark-dts.ts'
import { moduleExportOf } from './ark-dts.ts'
import type { PrimitiveRow, PrimitiveRows, PrimitiveSource, PrimitiveWrapper } from './primitive-rows.ts'
import { recipeNameOf } from './recipe-name.ts'
import { byName } from './sort.ts'

export function renderPrimitives(
  comp: PrimitiveComponent,
  rows: PrimitiveRows,
  hasTranslations: boolean,
  hasVariants: boolean,
  intlTypeName: string | undefined,
  replacedParts: ReadonlySet<string>,
) {
  const Pascal = pascalCase(comp.name)
  const recipeName = recipeNameOf(comp.name)
  const { generic } = rows
  const genericParams = generic ? `<${generic.param} extends ${generic.constraint} = ${generic.defaultType}>` : ''
  const translationsModule = rows.valueRows.find((row) => row.role === 'root')?.i18n
  const lines: string[] = ['"use client"', '']
  const omittedParts = new Set(comp.omit ?? [])
  const emitPartComment = (row: PrimitiveRow) => {
    if (replacedParts.has(row.part)) return
    const description = comp.partComments?.[row.part]
    const element = row.element
    if (!description) {
      if (!element || omittedParts.has(row.part)) return
      lines.push(`/** @element ${element} */`)
      return
    }
    if (!element) throw new Error(`${comp.name}: ${row.part} 缺少输出元素探测结果`)
    lines.push('/**')
    for (const line of description.split('\n')) lines.push(` * ${line}`.trimEnd())
    lines.push(' *', ` * @element ${element}`, ' */')
  }
  const sourceCode = (source: PrimitiveSource) => {
    if (source.kind === 'ark') return `${Pascal}.${source.part}`
    if (source.kind === 'factory') return `ark.${source.element}`
    return source.name
  }
  const omitOption = (row: PrimitiveRow) =>
    row.omitKeys.length > 0 ? `, [${row.omitKeys.map((key) => `'${key}'`).join(', ')}] as const` : ''
  const collectionImportLines = generic
    ? [
        "import type { ComponentProps, JSX } from 'react'",
        '',
        `import type { ${Pascal}RootComponentProps, ${Pascal}RootProviderProps } from '@ark-ui/react/${comp.name}'`,
        '',
        `import type { ${Pascal}Parts, ${Pascal}VariantProps } from '@yaniverse/design/recipes'`,
        `import { ${recipeName} } from '@yaniverse/design/recipes'`,
        '',
        `import type { ${[...new Set([generic.constraint, generic.defaultType])].join(', ')} } from '../../collection/index.ts'`,
      ]
    : ["import type { ComponentProps } from 'react'", '', `import { ${recipeName} } from '@yaniverse/design/recipes'`]
  lines.push(`import { ${Pascal} } from '@ark-ui/react/${comp.name}'`, ...collectionImportLines, '')
  if (rows.usesArk) {
    lines.push("import { ark } from '@ark-ui/react/factory'")
  }
  if (generic) {
    lines.push("import type { WithPartChannels } from '#/components/shared/index.ts'")
  }
  const internalValues = ['createPartAttrs', 'createStyleContext', ...(translationsModule ? ['withTranslations'] : [])]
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
  emitExportBlock(rows.collectionKeep, '../../collection/index.ts')
  if (rows.collectionKeep.length > 0 && rows.bulkArkKeep.length > 0) lines.push('')
  emitExportBlock(rows.bulkArkKeep, `@ark-ui/react/${comp.name}`)
  for (const row of rows.preludeRows) {
    if (row.emitComment) emitPartComment(row)
    lines.push(`export const ${row.exportName} = ${sourceCode(row.source)}`)
  }
  lines.push('')
  const wrapperNames: PrimitiveWrapper[] = ['withRootProvider', 'withProvider', 'withContext']
  lines.push(
    `const { ${wrapperNames.filter((wrapper) => rows.wrappers.has(wrapper)).join(', ')}, useStyleContext, usePartProps } = createStyleContext(${recipeName})`,
  )
  lines.push('')
  lines.push('export { useStyleContext, usePartProps }')
  lines.push('')
  const renderValueLines = (row: PrimitiveRow): string[] => {
    if (row.role === 'providerAlias') {
      return [`export const ${row.exportName} = ${sourceCode(row.source)}`]
    }
    if (row.role === 'rootProvider' || row.role === 'root') {
      let expression: string
      if (row.role === 'rootProvider') {
        expression = `withRootProvider(${sourceCode(row.source)}${row.slot ? `, { styledPart: '${row.slot}' }` : ''})`
      } else if (row.wrapper === 'withProvider') {
        expression = `withProvider(${sourceCode(row.source)}, '${row.slot ?? 'root'}'${omitOption(row)})`
      } else {
        expression = `withRootProvider(${sourceCode(row.source)})`
      }
      if (row.i18n) {
        expression = `withTranslations(${expression}, '${row.i18n.section}', ${row.i18n.fallback})`
      }
      if (row.props === 'generic' && generic) {
        const propsLine = `props: ${row.exportName}Props<${generic.param}>,`
        return row.role === 'rootProvider'
          ? [
              `export const ${row.exportName} = ${expression} as (${genericParams}(`,
              `  ${propsLine}`,
              ') => JSX.Element)',
            ]
          : [`export const ${row.exportName} = ${expression} as (${genericParams}(`, propsLine, ') => JSX.Element)']
      }
      return [`export const ${row.exportName} = ${expression}`]
    }
    if (row.wrapper === 'alias') {
      return [`export const ${row.exportName} = ${sourceCode(row.source)}`]
    }
    if (row.wrapper === 'withRootProvider') {
      return [
        `export const ${row.exportName} = withRootProvider(${sourceCode(row.source)}, { styledPart: '${row.slot}' })`,
      ]
    }
    return [
      `export const ${row.exportName} = ${row.wrapper}(${sourceCode(row.source)}, '${row.slot}'${omitOption(row)})`,
    ]
  }
  for (const row of rows.valueRows) {
    if (row.emitComment) emitPartComment(row)
    lines.push(...renderValueLines(row))
  }
  lines.push('')
  const renderPropsLines = (row: PrimitiveRow): string[] => {
    if (row.role === 'rootProvider' || row.role === 'root') {
      if (row.props === 'generic' && generic) {
        const baseType = row.role === 'rootProvider' ? `${Pascal}RootProviderProps` : `${Pascal}RootComponentProps`
        const base =
          row.propsOmitKeys.length > 0
            ? `Omit<${baseType}<${generic.param}>, ${row.propsOmitKeys.map((key) => `'${key}'`).join(' | ')}>`
            : `${baseType}<${generic.param}>`
        const ext = [base, ...(hasVariants ? [`${Pascal}VariantProps`] : []), `WithPartChannels<${Pascal}Parts>`]
        return [`export interface ${row.exportName}Props${genericParams} extends ${ext.join(',\n  ')} {}`]
      }
      return [`export interface ${row.exportName}Props extends ComponentProps<typeof ${row.exportName}> {}`]
    }
    if (row.props === 'alias') {
      return [`export type ${row.exportName}Props = ${sourceCode(row.source)}Props`]
    }
    return [`export interface ${row.exportName}Props extends ComponentProps<typeof ${row.exportName}> {}`]
  }
  for (const row of rows.propsRows) {
    lines.push(...renderPropsLines(row))
  }
  lines.push('')
  // 自定义槽/复合件的 CSS 选择器锚（data-scope/data-part 静态对象）；复合文件按需展开
  lines.push(`export const partAttrs = createPartAttrs(${recipeName}, '${comp.name}')`)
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
