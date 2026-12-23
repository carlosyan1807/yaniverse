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

import type { ComponentVariantAxis } from '#/lib/loaders/components/types.ts'

/** 单引号字符串字面量统一转义；轴默认值与轴值 fallback 共用。 */
export function formatStringLiteral(value: string): string {
  const escaped = value
    .replaceAll('\\', '\\\\')
    .replaceAll("'", "\\'")
    .replaceAll('\n', '\\n')
    .replaceAll('\r', '\\r')
    .replaceAll('\t', '\\t')
  return `'${escaped}'`
}

/**
 * 轴默认值为源码文本，与 prop 的 `@defaultValue` 同形态：
 * 字符串字面量加单引号并转义，number / boolean 原样；无默认值为缺省。
 *
 * 展示层直接交给 `Code`；`variant-controls` 需要原始 option key 时从字面量还原。
 */
function formatDefaultValue(value: unknown, axis: string): string | undefined {
  if (value === undefined || value === null) return undefined
  if (typeof value === 'string') return formatStringLiteral(value)
  if (typeof value === 'number' || typeof value === 'boolean') return String(value)
  throw new Error(`recipe 轴「${axis}」的默认值不是字面量（${typeof value}），无法作为变体键`)
}

/** recipe variants × defaultVariants → 轴清单 */
export function extractVariants(recipe: {
  variants?: Record<string, Record<string, unknown>>
  defaultVariants?: Record<string, unknown>
}): ComponentVariantAxis[] {
  const defaultVariants = recipe.defaultVariants ?? {}
  return Object.entries(recipe.variants ?? {}).map(([axis, values]) => {
    const defaultValue = formatDefaultValue(defaultVariants[axis], axis)
    return {
      axis,
      // 展示用类型由生成器从 typedoc 的轴成员补（recipe 运行时拿不到静态类型）
      type: '',
      values: Object.keys(values),
      ...(defaultValue !== undefined ? { defaultValue } : {}),
      description: '',
    }
  })
}

/**
 * recipe 源码 tv() 对象字面量的轴属性 JSDoc → 描述表。
 * 纯语法层读取（createSourceFile + getJSDocCommentsAndTags），零 checker。
 *
 * 支持 `tv({ extend: baseRecipe, variants })`：共享基座的轴注释写在基座上
 * （button 的 intent/variant/size/rounded 在 `buttonBaseRecipe`），只读最终 recipe
 * 的字面量会让这些轴描述静默落空。递归向上合并，自身字面量优先。
 */
export function extractAxisDescriptions(sourcePath: string, recipeName: string): Record<string, string> {
  const sourceFile = ts.createSourceFile(sourcePath, fs.readFileSync(sourcePath, 'utf-8'), ts.ScriptTarget.ES2022, true)
  return readAxisDescriptions(sourceFile, recipeName, new Set())
}

/** 递归读 recipe 的 variants JSDoc；extend 基座先取，自身字面量覆盖。 */
function readAxisDescriptions(
  sourceFile: ts.SourceFile,
  recipeName: string,
  visited: Set<string>,
): Record<string, string> {
  if (visited.has(recipeName)) return {}
  visited.add(recipeName)
  for (const stmt of sourceFile.statements) {
    if (!ts.isVariableStatement(stmt)) continue
    for (const decl of stmt.declarationList.declarations) {
      if (!ts.isIdentifier(decl.name) || decl.name.text !== recipeName) continue
      const call = decl.initializer
      if (!call || !ts.isCallExpression(call)) continue
      const cfg = call.arguments[0]
      if (!cfg || !ts.isObjectLiteralExpression(cfg)) continue
      const descriptions: Record<string, string> = {}
      // extend 链：基座的轴注释（如 buttonBaseRecipe）先在，自身 variants 覆盖
      const extendProp = cfg.properties.find(
        (p): p is ts.PropertyAssignment =>
          ts.isPropertyAssignment(p) && ts.isIdentifier(p.name) && p.name.text === 'extend',
      )
      if (extendProp && ts.isIdentifier(extendProp.initializer)) {
        Object.assign(descriptions, readAxisDescriptions(sourceFile, extendProp.initializer.text, visited))
      }
      const variantsProp = cfg.properties.find(
        (p): p is ts.PropertyAssignment =>
          ts.isPropertyAssignment(p) && ts.isIdentifier(p.name) && p.name.text === 'variants',
      )
      if (variantsProp && ts.isObjectLiteralExpression(variantsProp.initializer)) {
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
      }
      return descriptions
    }
  }
  return {}
}
