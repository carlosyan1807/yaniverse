import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { compareText } from '../order.ts'
import { scanExamples } from './scan.ts'

export const EXAMPLE_MANIFEST_PATH = resolve(import.meta.dirname, './meta.gen.ts')

const HEADER = `/**
 * 示例清单（构建期生成，请勿手动编辑）
 *
 * 生成：pnpm --filter @yaniverse/docs gen examples；Vite 插件在 dev/build 也会刷新。
 */`

const quote = (value: string): string => `'${value.replaceAll('\\', '\\\\').replaceAll("'", "\\'")}'`
const keyOf = (value: string): string => (/^[A-Za-z_$][\w$]*$/.test(value) ? value : quote(value))

export function renderExampleManifest(): string {
  const entries = scanExamples()
  const grouped = new Map<string, typeof entries>()
  for (const entry of entries) {
    const group = grouped.get(entry.framework)
    if (group) group.push(entry)
    else grouped.set(entry.framework, [entry])
  }

  const frameworkBlocks = [...grouped.keys()]
    .sort(compareText)
    .map((framework) => {
      const lines = (grouped.get(framework) ?? [])
        .map((entry) => `    ${quote(entry.name)}: ${quote(entry.specifier)},`)
        .join('\n')
      return `  ${keyOf(framework)}: {\n${lines}\n  },`
    })
    .join('\n')

  return `${HEADER}

export const exampleMeta = {
${frameworkBlocks}
} as const
`
}

export function writeExampleManifest(): boolean {
  const content = renderExampleManifest()
  const previous = existsSync(EXAMPLE_MANIFEST_PATH) ? readFileSync(EXAMPLE_MANIFEST_PATH, 'utf8') : undefined
  if (previous === content) return false

  writeFileSync(EXAMPLE_MANIFEST_PATH, content, 'utf8')
  return true
}
