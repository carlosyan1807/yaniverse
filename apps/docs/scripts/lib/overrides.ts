/**
 * 覆盖层（`overrides.<lang>.yaml`）的构建期校验。
 *
 * YAML 由人写、gen 不生成，所以这里是唯一的门禁：
 * - 首行 schema 指令对齐（目录搬过一次，这条路径 gen 管不着，漂了就静默失效）
 * - zod `.strict()` 卡住拼错的键名（静默忽略会渲染出空白表格）
 *
 * 报错一律带**仓库根相对路径**，控制台里能直接点开跳转。
 */

import fs from 'node:fs'
import path from 'node:path'

import { parse as parseYaml } from 'yaml'

import { OverridesSchema } from '../../src/catalog/schema/components.ts'

/**
 * YAML 第一行的编辑器提示必须指向本脚本实际写出的 schema。
 *
 * 这是唯一「写死在注释里、gen 管不着」的路径——目录一搬（`api-meta/` → `catalog/`）就会静默
 * 失效，编辑器不报错、只是不再补全。所以在这里核一次，漂移即失败。
 */
const SCHEMA_DIRECTIVE = '# yaml-language-server: $schema=../../schema/components.json'

/** 报错前缀：从仓库根算起的路径，便于终端里直接跳转 */
const REPORT_ROOT = 'apps/docs/src/catalog/components'

/**
 * 覆盖层写错键名在构建期就该炸，而不是等页面渲染出空白。
 *
 * @param outDir `src/catalog/components` 的绝对路径
 */
export function validateOverrides(outDir: string): void {
  const failures: string[] = []
  for (const comp of fs.readdirSync(outDir, { withFileTypes: true })) {
    if (!comp.isDirectory()) continue
    const dir = path.join(outDir, comp.name)
    for (const file of fs.readdirSync(dir)) {
      if (!/^overrides\..+\.yaml$/.test(file)) continue
      const where = `${REPORT_ROOT}/${comp.name}/${file}`
      const raw = fs.readFileSync(path.join(dir, file), 'utf-8')

      const directive = raw.split('\n', 1)[0]?.trim() ?? ''
      if (directive !== SCHEMA_DIRECTIVE) {
        failures.push(`${where}:1: 首行 schema 指令与 gen 产物不符，应为「${SCHEMA_DIRECTIVE}」`)
      }

      let parsed: unknown
      try {
        parsed = parseYaml(raw) ?? {}
      } catch (error) {
        // yaml 的解析错误自带 `at line N, column M`，原样带出即可定位
        failures.push(`${where}: YAML 解析失败 — ${(error as Error).message}`)
        continue
      }

      const result = OverridesSchema.safeParse(parsed)
      if (result.success) continue
      for (const issue of result.error.issues) {
        failures.push(`${where}: ${issue.path.join('.') || '(root)'} — ${issue.message}`)
      }
    }
  }
  if (failures.length > 0) {
    for (const line of failures) console.error(`✗ ${line}`)
    throw new Error(`覆盖层校验失败（${failures.length} 处），修完再重跑 gen:docs`)
  }
}
