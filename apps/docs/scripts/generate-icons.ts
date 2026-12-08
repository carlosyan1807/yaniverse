/**
 * docs 站图标 codegen：从 design 提取库取原始 SVG 数据，产纯数据产物。
 *
 * 直跑：pnpm --filter @yaniverse/docs gen:icons
 * 链路：design extractIconRecords（iconify 提取）→ 写盘；
 * docs 只持自己的清单与产物头，渲染由 icons/ 下的两个渲染器各自负责。
 *
 * 产物是纯数据（零框架依赖），`.astro` 与 React island 共用同一份 `iconBodies`。
 */

import { writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

import { extractIconRecords } from '../../../packages/design/scripts/extract-icons.ts'

// ============================================================
// docs 面图标清单
// ============================================================

/** 文档站 UI 挂件图标全名（iconify prefix:name；IntelliSense 可直接预览） */
const DOCS_ICON_NAMES = [
  // ========== 表格 ==========
  'tabler:minus', // 空值占位（props 表无默认值时显示横线）

  // ========== 语言选择器 ==========
  'tabler:language', // LanguageSelect 触发器「文/A」

  // ========== 主题选择器 ==========
  'tabler:sun', // ThemeSelect 亮色档
  'tabler:moon', // ThemeSelect 暗色档
  'tabler:device-laptop', // ThemeSelect auto 档（跟随系统）
] as const

// ============================================================
// 产物头
// ============================================================

const HEADER = `/**
 * docs 站内置图标数据（构建期生成，请勿手动编辑）
 *
 * 生成：pnpm --filter @yaniverse/docs gen:icons（来源：design 提取库 + DOCS_ICON_NAMES）
 * 定位：文档站 UI 挂件图标的原始 SVG 数据，供 icons/icon.astro 与 icons/icon.tsx 两个渲染器共用。
 */
`

// ============================================================
// 直跑入口
// ============================================================

const OUTPUT_PATH = resolve(import.meta.dirname, '../src/components/icons/icon-set.gen.ts')

async function main(): Promise<void> {
  const records = await extractIconRecords(DOCS_ICON_NAMES)

  const entries = records
    .toSorted((a, b) => a.fullName.localeCompare(b.fullName))
    .map(
      (record) =>
        `  ${JSON.stringify(record.fullName)}: {\n` +
        `    body: ${JSON.stringify(record.body)},\n` +
        `    w: ${record.w},\n` +
        `    h: ${record.h},\n` +
        `  },`,
    )
    .join('\n')

  const content = `${HEADER}\n/** 图标原始数据（按 iconify 全名索引）。 */\nexport const iconBodies = {\n${entries}\n} as const\n`

  await writeFile(OUTPUT_PATH, content, 'utf8')
  console.info(`[icons] 写入 ${records.length} 个图标 → ${OUTPUT_PATH}`)
}

void main()
