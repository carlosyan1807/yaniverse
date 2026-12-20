/**
 * 覆盖层（`overrides.<lang>.yaml`）的构建期校验。
 *
 * YAML 由人写、gen 不生成，所以这里是唯一的门禁：
 * - 文件名 lang 必须落在 `locales.ts` 的 LOCALES 语言集合里（Starlight 的 BCP 47 命名）
 * - 首行 schema 指令对齐（目录搬过一次，这条路径 gen 管不着，漂了就静默失效）
 * - zod `.strict()` 卡住拼错的键名（静默忽略会渲染出空白表格）
 * - 引用完整性：`parts` / `props` / `variants` 的键必须能在 `react.json` 里找到
 *   （写错的覆盖不生效、页面静默空白；被数据层过滤的 prop 如 `className` 也在这里被拒）
 *
 * 报错一律带**仓库根相对路径**，控制台里能直接点开跳转。
 */

import fs from 'node:fs'
import path from 'node:path'

import { parse as parseYaml } from 'yaml'

import { OverridesSchema } from '../../src/catalog/schema/components.ts'
import type { ComponentApi, ComponentOverrides } from '../../src/catalog/types.ts'

/**
 * YAML 第一行的编辑器提示必须指向本脚本实际写出的 schema。
 *
 * 这是唯一「写死在注释里、gen 管不着」的路径——目录一搬（`api-meta/` → `catalog/`）就会静默
 * 失效，编辑器不报错、只是不再补全。所以在这里核一次，漂移即失败。
 */
const SCHEMA_DIRECTIVE = '# yaml-language-server: $schema=../../../schema/components.json'

/** 报错前缀：从仓库根算起的路径，便于终端里直接跳转 */
const REPORT_ROOT = 'apps/docs/src/catalog/react/components'

/** react.json 里参与引用校验的两个索引 */
interface ApiIndex {
  /** part 名 → 该 part 的 prop 名集合 */
  parts: Map<string, Set<string>>
  /** recipe 轴名集合 */
  axes: Set<string>
}

function buildApiIndex(docs: ComponentApi[]): Map<string, ApiIndex> {
  return new Map(
    docs.map((doc) => [
      doc.component,
      {
        axes: new Set(doc.variants.map((axis) => axis.axis)),
        parts: new Map(doc.parts.map((part) => [part.name, new Set(part.props.map((prop) => prop.name))])),
      },
    ]),
  )
}

/**
 * 覆盖层写错键名/写错引用在构建期就该炸，而不是等页面渲染出空白。
 *
 * @param outDir `src/catalog/react/components` 的绝对路径
 * @param validLangs 合法语言后缀，来自 `src/lib/locales.ts` 的 LOCALES（Starlight 语言集合）
 */
export function validateOverrides(outDir: string, validLangs: string[], docs: ComponentApi[]): void {
  const failures: string[] = []
  const langSet = new Set(validLangs)
  const apiIndex = buildApiIndex(docs)
  for (const comp of fs.readdirSync(outDir, { withFileTypes: true })) {
    if (!comp.isDirectory()) continue
    const dir = path.join(outDir, comp.name)
    const api = apiIndex.get(comp.name)
    for (const file of fs.readdirSync(dir)) {
      if (!/^overrides\..+\.yaml$/.test(file)) continue
      const where = `${REPORT_ROOT}/${comp.name}/${file}`
      const lang = file.slice('overrides.'.length, -'.yaml'.length)
      if (!langSet.has(lang)) {
        failures.push(`${where}: 语言后缀「${lang}」不在 locales.ts 语言集合（${validLangs.join(', ')}）`)
      }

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
      if (!result.success) {
        for (const issue of result.error.issues) {
          failures.push(`${where}: ${issue.path.join('.') || '(root)'} — ${issue.message}`)
        }
        continue
      }

      // 结构过关后再查引用：键都真实存在于提取物，覆盖才会生效。
      if (!api) {
        failures.push(`${where}: 同目录没有 react.json，无法校验引用（先跑 gen:docs）`)
        continue
      }
      const overrides = parsed as ComponentOverrides
      for (const [partName, patch] of Object.entries(overrides.parts ?? {})) {
        const props = api.parts.get(partName)
        if (!props) {
          failures.push(
            `${where}: parts.${partName} 不存在（react.json 的 part：${[...api.parts.keys()].join(' / ')}）`,
          )
          continue
        }
        for (const propName of Object.keys(patch.props ?? {})) {
          if (!props.has(propName)) {
            failures.push(
              `${where}: parts.${partName}.props.${propName} 不在该 part 的 props 里` +
                `（被数据层过滤的 prop 不能覆盖；变体轴请写 variants.<axis>）`,
            )
          }
        }
      }
      for (const axis of Object.keys(overrides.variants ?? {})) {
        if (!api.axes.has(axis)) {
          failures.push(`${where}: variants.${axis} 不在 recipe 轴里（轴：${[...api.axes].join(' / ')}）`)
        }
      }
    }
  }
  if (failures.length > 0) {
    for (const line of failures) console.error(`✗ ${line}`)
    throw new Error(`覆盖层校验失败（${failures.length} 处），修完再重跑 gen:docs`)
  }
}
