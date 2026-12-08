/**
 * design recipe 的轴数据提取。
 *
 * 两个来源都在 `packages/design` 的源码里：`variants` / `defaultVariants` 是 tv() 的
 * 运行时对象，轴描述是同一文件里对象字面量属性的 JSDoc——后者 typedoc 够不着
 * （对象字面量属性不是 declaration，推断合成的 VariantProps 也不展开），所以用
 * TypeScript 纯语法层直读，不起 checker。
 */

import fs from 'node:fs'

import ts from 'typescript'

import type { ComponentVariantAxis } from '../../src/catalog/types.ts'

/**
 * 轴的默认值落盘为裸值：不加引号，只做字符串化。
 *
 * 同一份数据有两个消费方——`VariantControls` 要拿它匹配 SegmentGroup 的 `value`
 * （裸值 `solid`），`props-table` 要显示成字面量（`'solid'`）。引号属于展示层职责，
 * 写进数据契约会让 SegmentGroup 匹配不上、indicator 无处可停。
 */
function formatDefaultValue(value: unknown): string {
  if (value === undefined || value === null) return ''
  return String(value)
}

/** recipe variants × defaultVariants → 轴清单 */
export function extractVariants(recipe: {
  variants?: Record<string, Record<string, unknown>>
}): ComponentVariantAxis[] {
  const defaultVariants = (recipe as { defaultVariants?: Record<string, unknown> }).defaultVariants ?? {}
  return Object.entries(recipe.variants ?? {}).map(([axis, values]) => ({
    axis,
    values: Object.keys(values),
    defaultValue: formatDefaultValue(defaultVariants[axis]),
    description: '',
  }))
}

/**
 * recipe 源码 tv() 对象字面量的轴属性 JSDoc → 描述表。
 * 纯语法层读取（createSourceFile + getJSDocCommentsAndTags），零 checker。
 */
export function extractAxisDescriptions(sourcePath: string, recipeName: string): Record<string, string> {
  const sourceFile = ts.createSourceFile(sourcePath, fs.readFileSync(sourcePath, 'utf-8'), ts.ScriptTarget.ES2022, true)
  for (const stmt of sourceFile.statements) {
    if (!ts.isVariableStatement(stmt)) continue
    for (const decl of stmt.declarationList.declarations) {
      if (!ts.isIdentifier(decl.name) || decl.name.text !== recipeName) continue
      const call = decl.initializer
      if (!call || !ts.isCallExpression(call)) continue
      const cfg = call.arguments[0]
      if (!cfg || !ts.isObjectLiteralExpression(cfg)) continue
      const variantsProp = cfg.properties.find(
        (p): p is ts.PropertyAssignment =>
          ts.isPropertyAssignment(p) && ts.isIdentifier(p.name) && p.name.text === 'variants',
      )
      if (!variantsProp || !ts.isObjectLiteralExpression(variantsProp.initializer)) continue
      const descriptions: Record<string, string> = {}
      for (const axis of variantsProp.initializer.properties) {
        if (!ts.isPropertyAssignment(axis) || !ts.isIdentifier(axis.name)) continue
        const text = ts
          .getJSDocCommentsAndTags(axis)
          .map((doc) => {
            const comment = doc.comment
            if (typeof comment === 'string') return comment
            return comment ? comment.map((part) => part.text).join('') : ''
          })
          .join('')
          .trim()
        if (text) descriptions[axis.name.text] = text
      }
      return descriptions
    }
  }
  return {}
}
