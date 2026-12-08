import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, extname, join, relative, resolve } from 'node:path'
import process from 'node:process'

import * as ts from 'typescript'

/**
 * 检查源码中的相对导入和 `#/` 导入是否带显式扩展名。
 *
 * 只读：发现问题输出行号并以 1 退出，不修改文件。
 */

const root = process.cwd()
const sourceRoots = [
  'packages/react/src',
  'packages/design/src',
  'packages/design/scripts',
  'packages/toolkit/src',
  'scripts',
]
const extensions = ['.ts', '.tsx', '.css', '.json']
const indexFiles = ['index.ts', 'index.tsx', 'index.css', 'index.json']
const issues: string[] = []
const checkedFiles: string[] = []

const walk = (dir: string): void => {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === '.git') continue
    if (entry.name === 'storybook-static' || entry.name === 'coverage') continue
    if (entry.name.startsWith('.')) continue

    const full = join(dir, entry.name)
    if (entry.isDirectory()) {
      walk(full)
      continue
    }
    if (entry.isFile() && /\.(?:ts|tsx)$/.test(entry.name)) checkedFiles.push(full)
  }
}

const packageRootOf = (file: string): string | null => {
  const normalized = file.split('\\').join('/')
  const match = normalized.match(/^(.*\/packages\/[^/]+)\/(?:src|scripts)\//)
  return match?.[1] ? resolve(match[1]) : null
}

const resolveTarget = (file: string, specifier: string): string | null => {
  const clean = specifier.split('?')[0] ?? specifier
  const withoutHash = clean.split('#')[0] ?? clean

  if (!withoutHash.startsWith('.') && !withoutHash.startsWith('#/')) return null

  if (withoutHash.startsWith('#/')) {
    const packageRoot = packageRootOf(file)
    if (!packageRoot) return null
    return join(packageRoot, 'src', withoutHash.slice(2))
  }

  return resolve(dirname(file), withoutHash)
}

const checkSpecifier = (file: string, specifier: string, index: number): void => {
  const base = resolveTarget(file, specifier)
  if (!base) return

  const candidates = [base]
  if (!extname(base)) {
    for (const extension of extensions) candidates.push(`${base}${extension}`)
    for (const indexFile of indexFiles) candidates.push(join(base, indexFile))
  }

  if (candidates.some((candidate) => existsSync(candidate))) return

  const before = file.slice(0, index)
  const line = before.split('\n').length
  const lastNewline = before.lastIndexOf('\n')
  const column = index - lastNewline
  issues.push(`${relative(root, file)}:${line}:${column}  ${specifier}`)
}

for (const sourceRoot of sourceRoots) {
  const absolute = join(root, sourceRoot)
  if (existsSync(absolute)) walk(absolute)
}

for (const file of checkedFiles) {
  const source = readFileSync(file, 'utf8')
  const scriptKind = file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS
  const sourceFile = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, scriptKind)

  const visit = (node: ts.Node): void => {
    if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) {
      const specifier = node.moduleSpecifier
      if (specifier && ts.isStringLiteral(specifier)) {
        checkSpecifier(file, specifier.text, specifier.getStart(sourceFile))
      }
    }

    if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword) {
      const argument = node.arguments[0]
      if (argument && ts.isStringLiteral(argument)) {
        checkSpecifier(file, argument.text, argument.getStart(sourceFile))
      }
    }

    ts.forEachChild(node, visit)
  }

  visit(sourceFile)
}

if (issues.length > 0) {
  console.error(`import 扩展名检查失败：${issues.length} 个问题，${checkedFiles.length} 个文件`)
  for (const issue of issues) console.error(`  ${issue}`)
  process.exit(1)
}

console.log(`import 扩展名检查通过：${checkedFiles.length} 个文件`)
