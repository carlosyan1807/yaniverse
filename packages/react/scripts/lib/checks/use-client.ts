import { readdirSync, readFileSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

import { COMPONENTS_DIR, REACT_ROOT, UI_DIR } from '../shared.ts'
import type { Check } from './types.ts'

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

/**
 * 校验组件源码的 "use client" 指令边界：
 * - 料层（primitives/context/use-*）与 .tsx 组件必须带指令；
 * - index/translations、stories/tests/examples 与非组件文件不得带指令。
 */
export const useClientCheck = {
  id: 'use-client',
  description: '校验 "use client" 指令边界',
  run() {
    const errors: string[] = []

    const check = (file: string, shouldHave: boolean): void => {
      const relPath = relative(REACT_ROOT, file)
      if (shouldHave) {
        if (!hasDirective(file)) errors.push(`${relPath}: 缺少 "use client"`)
        return
      }
      if (hasDirective(file)) errors.push(`${relPath}: 不应出现 "use client"`)
    }

    for (const file of walk(UI_DIR)) {
      const relPath = relative(UI_DIR, file)
      const isSkeleton = relPath === 'skeleton' || relPath.startsWith(`skeleton${sep}`)
      const isTest =
        relPath.includes('__tests__') || relPath.includes(`examples${sep}`) || /\.(stories|test)\.tsx$/.test(relPath)

      if (isSkeleton) {
        check(file, false)
        continue
      }
      if (isTest) continue

      const name = file.split(/[\\/]/).pop() ?? ''
      if (name === 'index.ts' || name === 'translations.ts') {
        check(file, false)
        continue
      }
      if (name === 'primitives.ts' || name === 'context.ts' || /^use-.+\.ts$/.test(name)) {
        check(file, true)
        continue
      }
      if (name.endsWith('.tsx')) check(file, true)
    }

    for (const file of walk(join(COMPONENTS_DIR, 'collection'))) {
      check(file, false)
    }
    for (const file of [join(COMPONENTS_DIR, 'index.ts'), join(REACT_ROOT, 'src/index.ts')]) {
      check(file, false)
    }

    if (errors.length > 0) {
      throw new Error([`use-client 检查失败：${errors.length} 处不符合约定`, ...errors].join('\n'))
    }
  },
} satisfies Check
