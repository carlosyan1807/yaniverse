import fs from 'node:fs'
import path from 'node:path'

import ts from 'typescript'

import type { PrimitiveComponent } from '../primitives-registry.ts'

export interface ElementViolation {
  file: string
  rule: string
  detail: string
}

interface CheckPartElementsOptions {
  component: PrimitiveComponent
  dir: string
  memberParts: string[]
  /** 非普通成员面的公共 part（如无槽 provider 额外件）：同样要求元素登记/校验，但不进入 part 生成循环 */
  extraParts?: string[]
  tsxParts: Set<string>
  requireRegistryElements: boolean
}

const ELEMENT_PATTERN = /^(none|[a-z][a-z0-9-]*)$/

function readTagComment(comment: string | ts.NodeArray<ts.JSDocComment> | undefined): string {
  if (typeof comment === 'string') return comment.trim()
  if (comment === undefined) return ''
  return comment
    .map((part) => part.text)
    .join('')
    .trim()
}

function readElementTag(node: ts.Node): { tag?: string; error?: string } {
  const tags = ts.getJSDocTags(node).filter((tag) => tag.tagName.text === 'element')
  if (tags.length === 0) return { error: '缺少 @element；公共 part 必须标记实际元素（无 DOM 用 @element none）' }
  if (tags.length > 1) return { error: '重复的 @element；每个公共 part 只能有一个元素标记' }
  const tag = readTagComment(tags[0]?.comment)
  if (!ELEMENT_PATTERN.test(tag)) {
    return { error: `@element 值不合法：${JSON.stringify(tag)}；只允许 none 或裸小写标签名（如 div、span、svg）` }
  }
  return { tag }
}

function exportedComponentName(statement: ts.Statement): string | undefined {
  const modifiers = ts.canHaveModifiers(statement) ? ts.getModifiers(statement) : undefined
  const exported = modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword) ?? false
  if (!exported) return undefined

  if (ts.isFunctionDeclaration(statement) && statement.name) return statement.name.text
  if (ts.isVariableStatement(statement)) {
    const declaration = statement.declarationList.declarations.find((item) => ts.isIdentifier(item.name))
    return declaration && ts.isIdentifier(declaration.name) ? declaration.name.text : undefined
  }
  return undefined
}

function scanTsxComments(dir: string): ElementViolation[] {
  const violations: ElementViolation[] = []
  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith('.tsx') || /\.(stories|test)\.tsx$/.test(file) || file.endsWith('.legacy.tsx')) continue
    const fullPath = path.join(dir, file)
    const source = ts.createSourceFile(
      fullPath,
      fs.readFileSync(fullPath, 'utf8'),
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX,
    )
    for (const statement of source.statements) {
      const name = exportedComponentName(statement)
      // 公共 part 都是大写组件；小写导出是工厂/工具（如 createToaster），不参与元素检查
      if (!name || !/^[A-Z]/.test(name)) continue
      const { error } = readElementTag(statement)
      if (error) violations.push({ file, rule: 'element', detail: `${name}: ${error}` })
    }
  }
  return violations
}

export function checkPartElements({
  component,
  dir,
  memberParts,
  extraParts = [],
  tsxParts,
  requireRegistryElements,
}: CheckPartElementsOptions): ElementViolation[] {
  if (!fs.existsSync(dir)) {
    return [{ file: component.name, rule: 'element', detail: `组件目录不存在：${dir}` }]
  }

  const violations = scanTsxComments(dir)
  const partElements = component.partElements ?? {}
  const partComments = component.partComments ?? {}

  if (!requireRegistryElements) {
    if (Object.keys(partElements).length > 0) {
      violations.push({
        file: component.name,
        rule: 'element',
        detail: '自写件不应使用 partElements；元素应写在 .tsx 的 @element 上',
      })
    }
    return violations
  }

  const validParts = new Set([...memberParts, ...extraParts])
  const publicParts = [...memberParts, ...extraParts].filter(
    (part) => !(component.omit ?? []).includes(part) && !/hidden(?:Input|Select)$/i.test(part),
  )

  for (const part of publicParts) {
    if (!tsxParts.has(part) && !partElements[part]) {
      violations.push({ file: component.name, rule: 'element', detail: `${part}: 无独立 .tsx，缺少 partElements 登记` })
    }
  }

  for (const [part, element] of Object.entries(partElements)) {
    if (!validParts.has(part)) {
      violations.push({ file: component.name, rule: 'element', detail: `partElements.${part} 不是该组件的公共 part` })
    }
    if (tsxParts.has(part)) {
      violations.push({ file: component.name, rule: 'element', detail: `partElements.${part} 与独立 .tsx 重复` })
    }
    if (!ELEMENT_PATTERN.test(element)) {
      violations.push({
        file: component.name,
        rule: 'element',
        detail: `partElements.${part} 值不合法：${JSON.stringify(element)}`,
      })
    }
    if (partComments[part] && !element) {
      violations.push({
        file: component.name,
        rule: 'element',
        detail: `partElements.${part} 缺失——有描述就必须登记元素`,
      })
    }
  }

  for (const part of Object.keys(partComments)) {
    if (!validParts.has(part)) {
      violations.push({ file: component.name, rule: 'element', detail: `partComments.${part} 不是该组件的公共 part` })
    }
    if (tsxParts.has(part)) {
      violations.push({ file: component.name, rule: 'element', detail: `partComments.${part} 与独立 .tsx 重复` })
    }
    if (!partElements[part]) {
      violations.push({
        file: component.name,
        rule: 'element',
        detail: `partComments.${part} 有描述但缺少 partElements`,
      })
    }
  }

  return violations
}
