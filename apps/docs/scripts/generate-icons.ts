/**
 * docs 站图标 codegen：从 design 提取库取原始 SVG 数据，产纯数据产物。
 *
 * 直跑：pnpm --filter @yaniverse/docs gen icons
 * 链路：design extractIconRecords（iconify 提取）→ 写盘；
 * docs 只持自己的清单与产物头，渲染由 icons/icon.astro 负责。
 *
 * 产物是纯数据（零框架依赖），`.astro` 与 React island 共用同一份 `iconBodies`。
 */

import { existsSync } from 'node:fs'
import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

import { compareText } from '#/lib/order.ts'

import { extractIconRecords } from '../../../packages/design/scripts/extract-icons.ts'

// ============================================================
// docs 面图标清单
// ============================================================

/** 文档站 UI 挂件图标全名（iconify prefix:name；IntelliSense 可直接预览） */
const DOCS_ICON_NAMES = [
  'tabler:minus', // 空值占位（props 表无默认值时显示横线）
] as const

// ============================================================
// 产物头
// ============================================================

const HEADER = `/**
 * docs 站内置图标数据（构建期生成，请勿手动编辑）
 *
 * 生成：pnpm --filter @yaniverse/docs gen icons（来源：design 提取库 + DOCS_ICON_NAMES）
 * 定位：文档站 UI 挂件图标的原始 SVG 数据，供 icons/icon.astro 渲染。
 */
`

// ============================================================
// 直跑入口
// ============================================================

const OUTPUT_PATH = resolve(import.meta.dirname, '../src/components/icons/icon-set.gen.ts')

/** 与仓库 Biome 格式一致的单引号字面量；内容含单引号时退回 JSON 双引号。 */
function quote(value: string): string {
  if (value.includes("'")) return JSON.stringify(value)
  const escaped = value.replaceAll('\\', '\\\\').replaceAll('\n', '\\n').replaceAll('\r', '\\r').replaceAll('\t', '\\t')
  return `'${escaped}'`
}

async function main(): Promise<void> {
  const records = await extractIconRecords(DOCS_ICON_NAMES)

  const entries = records
    .toSorted((a, b) => compareText(a.fullName, b.fullName))
    .map(
      (record) =>
        `  ${quote(record.fullName)}: {\n` +
        `    body: ${quote(record.body)},\n` +
        `    w: ${record.w},\n` +
        `    h: ${record.h},\n` +
        `  },`,
    )
    .join('\n')

  const content = `${HEADER}\n/** 图标原始数据（按 iconify 全名索引）。 */\nexport const iconBodies = {\n${entries}\n} as const\n`

  if (existsSync(OUTPUT_PATH)) {
    const previous = await readFile(OUTPUT_PATH, 'utf8')
    if (previous === content) {
      console.info(`[icons] ${records.length} 个图标无变化`)
      return
    }
  }
  await writeFile(OUTPUT_PATH, content, 'utf8')
  console.info(`[icons] 写入 ${records.length} 个图标 → ${OUTPUT_PATH}`)
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error))
  process.exitCode = 1
})
