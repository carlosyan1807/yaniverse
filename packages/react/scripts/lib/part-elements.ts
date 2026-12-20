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
  memberParts?: string[]
  /** 非普通成员面的公共 part（如无槽 provider 额外件）：同样要求元素登记/校验，但不进入 part 生成循环 */
  extraParts?: string[]
  tsxParts?: Set<string>
  /** 自动探测的元素表（camelCase part → 实际输出标签）；缺席视为自创件，只做 .tsx 注释扫描 */
  elements?: ReadonlyMap<string, string>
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
  memberParts = [],
  extraParts = [],
  tsxParts = new Set(),
  elements,
}: CheckPartElementsOptions): ElementViolation[] {
  if (!fs.existsSync(dir)) {
    return [{ file: component.name, rule: 'element', detail: `组件目录不存在：${dir}` }]
  }

  const violations = scanTsxComments(dir)
  if (!elements) return violations
  const partComments = component.partComments ?? {}

  const validParts = new Set([...memberParts, ...extraParts])
  const publicParts = [...memberParts, ...extraParts].filter(
    (part) => !(component.omit ?? []).includes(part) && !/hidden(?:Input|Select)$/i.test(part),
  )

  for (const part of publicParts) {
    if (tsxParts.has(part)) continue
    const element = elements.get(part)
    if (element === undefined) {
      violations.push({
        file: component.name,
        rule: 'element',
        detail: `${part}: 无独立 .tsx，缺少 Ark 元素探测结果`,
      })
    } else if (!ELEMENT_PATTERN.test(element)) {
      violations.push({
        file: component.name,
        rule: 'element',
        detail: `Ark 探测元素 ${part}=${JSON.stringify(element)} 不合法`,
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
    if (!elements.get(part)) {
      violations.push({
        file: component.name,
        rule: 'element',
        detail: `partComments.${part} 有描述但缺少 Ark 元素探测结果`,
      })
    }
  }

  return violations
}
