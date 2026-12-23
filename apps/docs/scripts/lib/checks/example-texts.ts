import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { relative, resolve } from 'node:path'

import { parse as parseYaml } from 'yaml'

import { EXAMPLE_EXTENSION, EXAMPLES_DIR } from '#/lib/examples/constants.ts'
import { exampleTextKeys } from '#/lib/examples/localize.ts'
import { scanExamples } from '#/lib/examples/scan.ts'
import type { ComponentOverrides } from '#/lib/loaders/components/types.ts'
import { LOCALES } from '#/lib/locales.ts'

import type { CatalogOutputConfig } from '../types.ts'
import type { Check } from './types.ts'

/** 读一个 overrides 文件里的 examples 字典；文件或字典不存在返回空。 */
function readExamples(file: string): Record<string, Record<string, unknown>> {
  if (!existsSync(file)) return {}
  const parsed = (parseYaml(readFileSync(file, 'utf-8')) ?? {}) as ComponentOverrides
  return (parsed.examples ?? {}) as Record<string, Record<string, unknown>>
}

function reportPath(catalog: CatalogOutputConfig, file: string): string {
  const relativePath = relative(catalog.catalogDir, file).split('\\').join('/')
  return `${catalog.reportRoot}/${relativePath}`
}

export function createExampleTextsCheck(catalog: CatalogOutputConfig): Check {
  return {
    id: 'example-texts',
    description: '校验示例注解文案与 overrides 一致性',
    run() {
      const errors: string[] = []
      const entries = scanExamples(catalog.exampleRoots)
      const roots = new Map<string, string>(catalog.exampleRoots.map((root) => [root.framework, root.directory]))
      const examplesByComponent = new Map<string, Set<string>>()

      for (const entry of entries) {
        const examples = examplesByComponent.get(entry.component) ?? new Set<string>()
        examples.add(entry.example)
        examplesByComponent.set(entry.component, examples)

        const root = roots.get(entry.framework)
        if (!root) {
          errors.push(`示例「${entry.name}」的 framework「${entry.framework}」没有对应扫描根`)
          continue
        }
        const sourceFile = resolve(root, entry.component, EXAMPLES_DIR, `${entry.example}${EXAMPLE_EXTENSION}`)
        const source = readFileSync(sourceFile, 'utf-8')
        const keys = new Set(exampleTextKeys(source))
        const sourceLabel = reportPath(catalog, sourceFile)

        for (const locale of Object.values(LOCALES)) {
          const overrideFile = resolve(catalog.catalogDir, entry.component, `overrides.${locale.lang}.yaml`)
          const texts = readExamples(overrideFile)[entry.example] ?? {}
          for (const key of keys) {
            const value = texts[key]
            if (typeof value !== 'string' || value.trim() === '') {
              errors.push(
                `${sourceLabel}: 示例「${entry.name}」的注解键「${key}」在 ${reportPath(catalog, overrideFile)} 中缺少文案`,
              )
            }
          }
          for (const key of Object.keys(texts)) {
            if (!keys.has(key)) {
              errors.push(
                `${reportPath(catalog, overrideFile)}: examples.${entry.example}.${key} 未被 ${sourceLabel} 引用`,
              )
            }
          }
        }
      }

      const components = readdirSync(catalog.catalogDir, { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .map((entry) => entry.name)
        .sort()
      for (const component of components) {
        const knownExamples = examplesByComponent.get(component) ?? new Set<string>()
        for (const locale of Object.values(LOCALES)) {
          const overrideFile = resolve(catalog.catalogDir, component, `overrides.${locale.lang}.yaml`)
          const examples = readExamples(overrideFile)
          for (const example of Object.keys(examples)) {
            if (!knownExamples.has(example)) {
              errors.push(`${reportPath(catalog, overrideFile)}: examples.${example} 不是组件「${component}」的示例`)
            }
          }
        }
      }

      if (errors.length > 0) throw new Error([...new Set(errors)].join('\n'))
    },
  }
}
