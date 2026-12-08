/**
 * 生成 src/colors/scales-compact.gen.ts：将 @radix-ui/colors 的 P3 色板转为 [L,C,H] 元组独立导出。
 *
 * 仅在有新色板或 Radix 更新时手动运行：
 *   pnpm --filter @yaniverse/design build:scales
 */

import * as radix from '@radix-ui/colors'
import Color from 'colorjs.io'

import { SCALE_NAMES } from '../src/colors/config.ts'
import { createBanner, logger, resolveScriptPath, writeFile } from './utils.ts'

const SCALES_COMPACT_PATH = resolveScriptPath('../src/colors/scales-compact.gen.ts')

const BANNER = createBanner({ source: 'scripts/generate-scales-compact.ts' })

function toOklchTuple(p3Str: string): [number, number, number] {
  const c = new Color(p3Str).to('oklch')
  const [l, chroma, h] = c.coords
  return [
    Number((l ?? 0).toFixed(4)),
    Number((chroma ?? 0).toFixed(4)),
    h === undefined || h === null || Number.isNaN(h) ? 0 : Number(h.toFixed(4)),
  ]
}

function formatTupleArray(values: readonly [number, number, number][]): string {
  const lines = values.map(([l, c, h]) => `  [${l}, ${c}, ${h}],`)
  return `[\n${lines.join('\n')}\n] as const`
}

function buildModule(): string {
  const radixMap = radix as unknown as Record<string, Record<string, string>>
  const entries: string[] = []

  for (const name of SCALE_NAMES) {
    const lightKey = `${name}P3`
    const darkKey = `${name}DarkP3`

    const lightScale: [number, number, number][] = []
    const darkScale: [number, number, number][] = []

    for (let i = 1; i <= 12; i++) {
      const prop = `${name}${i}`
      const lightVal = radixMap[lightKey]?.[prop]
      if (lightVal) lightScale.push(toOklchTuple(lightVal))
      const darkVal = radixMap[darkKey]?.[prop]
      if (darkVal) darkScale.push(toOklchTuple(darkVal))
    }

    if (lightScale.length === 12) {
      entries.push(`export const ${name}Light = ${formatTupleArray(lightScale)}`)
    }
    if (darkScale.length === 12) {
      entries.push(`export const ${name}Dark = ${formatTupleArray(darkScale)}`)
    }
  }

  return `${BANNER}\n\n${entries.join('\n\n')}\n`
}

async function main(): Promise<void> {
  await writeFile(SCALES_COMPACT_PATH, buildModule())
  logger.success('已完成 scales-compact.gen.ts 生成。')
}

void main()
