import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

import { compareText } from '../order.ts'
import {
  CATALOG_COMPONENTS_DIR,
  EXAMPLE_EXTENSION,
  EXAMPLE_NAME_SEPARATOR,
  EXAMPLE_SPECIFIER_PREFIX,
  EXAMPLES_DIR,
} from './constants.ts'

export interface ExampleRoot {
  readonly directory: string
  readonly framework: string
}

/**
 * docs 的示例来源。examples 归 docs 后，只扫描文档站自己的 catalog；
 * packages/react 的 examples 只服务 Storybook，不进入这里。
 * 未来 catalog 按框架分层后，framework 可以从目录段推导；当前还需要在根上声明。
 */
export const EXAMPLE_ROOTS = [
  {
    directory: resolve(import.meta.dirname, '../..', CATALOG_COMPONENTS_DIR),
    framework: 'react',
  },
] as const satisfies readonly ExampleRoot[]

export interface ExampleEntry {
  readonly name: string
  readonly component: string
  readonly example: string
  readonly specifier: string
  readonly framework: string
}

/** 扫描配置根下的 `<component>/examples/*.tsx`；空文件/纯空白文件先忽略，同名按根顺序先到先得。 */
export function scanExamples(roots: readonly ExampleRoot[] = EXAMPLE_ROOTS): ExampleEntry[] {
  const entries = new Map<string, ExampleEntry>()

  for (const root of roots) {
    for (const componentDir of readdirSync(root.directory, { withFileTypes: true })) {
      if (!componentDir.isDirectory()) continue

      const examplesDir = join(root.directory, componentDir.name, EXAMPLES_DIR)
      if (!existsSync(examplesDir)) continue

      for (const file of readdirSync(examplesDir, { withFileTypes: true })) {
        if (!file.isFile() || !file.name.endsWith(EXAMPLE_EXTENSION)) continue
        if (readFileSync(join(examplesDir, file.name), 'utf8').trim().length === 0) continue

        const example = file.name.slice(0, -EXAMPLE_EXTENSION.length)
        const name = `${componentDir.name}${EXAMPLE_NAME_SEPARATOR}${example}`
        if (entries.has(name)) continue

        entries.set(name, {
          name,
          component: componentDir.name,
          example,
          specifier: `${EXAMPLE_SPECIFIER_PREFIX}/${componentDir.name}/${EXAMPLES_DIR}/${example}${EXAMPLE_EXTENSION}`,
          framework: root.framework,
        })
      }
    }
  }

  return [...entries.values()].sort((left, right) => compareText(left.name, right.name))
}
