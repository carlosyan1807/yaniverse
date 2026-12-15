import { readdirSync, readFileSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

import { fail, ok } from './lib/report.ts'

const packageRoot = process.cwd()
const componentsRoot = join(packageRoot, 'src/components')
const uiRoot = join(componentsRoot, 'ui')
const errors: string[] = []
let required = 0
let forbidden = 0

function hasDirective(file: string): boolean {
  const firstLine = readFileSync(file, 'utf8').trimStart().split(/\r?\n/, 1)[0]?.trim()
  return firstLine === "'use client'" || firstLine === '"use client"'
}

function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name)
    return entry.isDirectory() ? walk(path) : [path]
  })
}

function check(file: string, shouldHave: boolean): void {
  const path = relative(packageRoot, file)

  if (shouldHave) {
    required += 1
    if (!hasDirective(file)) {
      errors.push(`${path}: 缺少 "use client"`)
    }
    return
  }

  forbidden += 1
  if (hasDirective(file)) {
    errors.push(`${path}: 不应出现 "use client"`)
  }
}

for (const file of walk(uiRoot)) {
  const path = relative(uiRoot, file)
  const isSkeleton = path === 'skeleton' || path.startsWith(`skeleton${sep}`)
  const isTest = path.includes('__tests__') || path.includes(`examples${sep}`) || /\.(stories|test)\.tsx$/.test(path)

  if (isSkeleton) {
    check(file, false)
    continue
  }

  if (isTest) {
    continue
  }

  const name = file.split(/[\\/]/).pop() ?? ''

  if (name === 'index.ts' || name === 'translations.ts') {
    check(file, false)
    continue
  }

  if (name === 'primitives.ts' || name === 'context.ts' || /^use-.+\.ts$/.test(name)) {
    check(file, true)
    continue
  }

  if (name.endsWith('.tsx')) {
    check(file, true)
  }
}

for (const file of walk(join(componentsRoot, 'collection'))) {
  check(file, false)
}

for (const file of [join(packageRoot, 'src/components/index.ts'), join(packageRoot, 'src/index.ts')]) {
  check(file, false)
}

if (errors.length > 0) {
  for (const error of errors) {
    fail(error)
  }
  fail(`use-client 检查失败：${errors.length} 处不符合约定`)
  process.exitCode = 1
} else {
  ok(`use-client 检查通过：${required} 个必加，${forbidden} 个禁加`)
}
