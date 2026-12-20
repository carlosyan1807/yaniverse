import fs from 'node:fs'
import path from 'node:path'

import { camelCase, kebabCase, pascalCase } from '@yaniverse/toolkit'

import type { PrimitiveComponent } from '../primitives-registry.ts'
import type { ArkExport } from './ark-dts.ts'
import { moduleExportOf } from './ark-dts.ts'
import type { ComponentSurface } from './component-surface.ts'
import type { PrimitiveRows } from './primitive-rows.ts'
import type { IndexMember } from './render-index.ts'
import { renderIndex } from './render-index.ts'
import { info, warn } from './report.ts'

/** index 替换件来源：camelCase part → `<comp>-<part>.tsx` 导出符号 */
export type CustomParts = Record<string, { from: string; name: string }>

export interface IndexPipelineInput {
  comp: PrimitiveComponent
  primitives: PrimitiveRows
  surface: ComponentSurface
  contextMembers: ArkExport[]
  hasTranslations: boolean
  dir: string
}

export interface IndexPipelineResult {
  content: string
  errors: string[]
  /** 由 `.tsx` 替换件接管的 part（primitives 侧不发射公共 JSDoc） */
  replacedParts: ReadonlySet<string>
}

/**
 * index 管线：消费 primitives 行清单与导出类型面，叠加目录 `.tsx` 探测与 index 覆盖，
 * 完成替换件/assignTarget 解析、compositeOnly 与 public surface 校验，再交给纯模板渲染。
 */
export function runIndexPipeline({
  comp,
  primitives,
  surface,
  contextMembers,
  hasTranslations,
  dir,
}: IndexPipelineInput): IndexPipelineResult {
  const detected = detectComposites(comp, surface.memberParts, dir)
  const replacedParts = new Set(Object.keys(detected.customParts))
  const errors: string[] = []
  // compositeOnly 悬空校验：无对应复合文件即硬错（index 换源引用悬空）
  for (const [part, decl] of Object.entries(comp.customParts ?? {})) {
    if (decl !== undefined && typeof decl === 'object' && !('binding' in decl) && !detected.customParts[part]) {
      errors.push(`${comp.name}: compositeOnly 槽 ${part} 无对应复合文件 ${comp.name}-${part}.tsx`)
    }
  }
  // 复合封装输出扫描：JSX 标签引用的本组件材料 ↔ omit 声明双向对照 + Hidden* 待封装信号。
  // 扫描只校验不决策——公共面的单一数据源是注册表声明，实现源码漂移由报警暴露。
  const compositeRefs = [
    ...Object.values(detected.customParts),
    ...(detected.assignTarget ? [detected.assignTarget] : []),
  ]
  const compositeOutputs = new Set<string>()
  for (const ref of compositeRefs) {
    const file = path.join(dir, ref.from.replace('./', ''))
    if (!fs.existsSync(file)) continue
    const src = fs.readFileSync(file, 'utf8')
    for (const m of src.matchAll(/<([A-Z][\w$]*)/g)) compositeOutputs.add(m[1] ?? '')
  }
  const omittedPascal = new Set((comp.omit ?? []).map((s) => pascalCase(s)))
  const materialNames = new Set<string>(surface.visualParts.map((s) => pascalCase(s)))
  const keepNames = new Set<string>()
  for (const e of primitives.keep) {
    if (!e.isType) {
      const name = moduleExportOf(comp, e.name) ?? e.name
      materialNames.add(name)
      keepNames.add(name)
    }
  }
  const memberPascal = new Set(surface.memberParts.map((s) => pascalCase(s)))
  for (const out of compositeOutputs) {
    // Hidden* 家族由 keyPattern 无条件排除，无需 omit；keep 材料（Provider/Context 类 infra）非视觉封装目标，
    // 其余材料输出未声明才报警
    if (
      !materialNames.has(out) ||
      memberPascal.has(out) ||
      keepNames.has(out) ||
      omittedPascal.has(out) ||
      /Hidden(?:Input|Select)/.test(out)
    )
      continue
    warn(`${comp.name}: 复合封装输出 ${out} 但未排除公共面（建议注册表 omit）`)
  }
  // recipe 空槽 = 纯占位（只为满足「视觉 part 必须有槽」的覆盖要求），无样式即无「过度排除」可言
  const isBlankSlot = (pascal: string) => {
    const camel = pascal.charAt(0).toLowerCase() + pascal.slice(1)
    const slot = surface.recipeSlots[camel]
    const text = Array.isArray(slot) ? slot.join(' ') : typeof slot === 'string' ? slot : ''
    return text.trim() === ''
  }
  for (const o of omittedPascal) {
    // RootProvider 属结构性排除（withRootProvider 通道，非复合输出），豁免输出对照
    if (o === 'RootProvider') continue
    if (!materialNames.has(o) || compositeOutputs.has(o) || isBlankSlot(o)) continue
    warn(`${comp.name}: omit 声明的 ${o} 无任何复合封装输出（疑似过度排除）`)
  }
  const hiddenPart = ['hiddenInput', 'hiddenSelect'].find((p) => surface.allParts.includes(p))
  if (hiddenPart && ![...compositeOutputs].some((n) => /Hidden(?:Input|Select)$/.test(n))) {
    info(`${comp.name}: ${hiddenPart} 已从公共面排除，但尚无父封装内置输出（待父封装落地）`)
  }

  const rowsByPart = new Map(primitives.valueRows.map((row) => [row.part, row]))
  const compositeMembers: IndexMember[] = surface.memberParts
    .filter((part) => !(comp.omit ?? []).includes(part))
    .map((part) => {
      const publicPart = comp.aliases?.[part] ?? pascalCase(part)
      const replacement = detected.customParts[part]
      if (replacement) return { part: publicPart, ...replacement }
      const row = rowsByPart.get(part)
      return { part: publicPart, from: './primitives.ts', name: row?.exportName ?? pascalCase(part) }
    })
  const translationsModule = primitives.valueRows.find((row) => row.role === 'root')?.i18n
  const content = renderIndex(
    comp,
    primitives.keep,
    compositeMembers,
    detected.assignTarget,
    hasTranslations,
    contextMembers,
    translationsModule,
  )
  return { content, errors, replacedParts }
}

/** 约定探测：目录内 `<comp>-<part>.tsx` 替换件与 assign target（显式声明只供 element 与意图；*.legacy.tsx / stories 静默排除） */
function detectComposites(
  comp: PrimitiveComponent,
  memberParts: string[],
  dir: string,
): {
  customParts: CustomParts
  assignTarget: { from: string; name: string } | undefined
} {
  const files = fs.existsSync(dir) ? fs.readdirSync(dir) : []
  const customParts: CustomParts = {}
  for (const part of memberParts) {
    const file = `${comp.name}-${kebabCase(part)}.tsx`
    if (!files.includes(file)) continue
    customParts[part] = { from: `./${file}`, name: pascalCase(`${comp.name}-${kebabCase(part)}`) }
    // 探测兜底正常工作；显式声明是一等公民——root 换源属 assign target 探测语义，不提示
    if (part !== 'root' && !comp.customParts?.[part] && comp.providerComponents?.[part] === undefined) {
      info(`${comp.name}: ${part} 替换件由文件探测接管（${file}）`)
    }
  }
  // assign target 探测优先级：目录同名 `<comp>.tsx`（厚位正名）> `<comp>-root.tsx`（薄封装升格首层）> 裸 Root
  // （复合根显式声明与 `<comp>-composite.tsx` 存量分支已退役：薄升格定案后零消费，0040 M6.1/M7）
  const assignTarget = files.includes(`${comp.name}.tsx`)
    ? { from: `./${comp.name}.tsx`, name: pascalCase(comp.name) }
    : files.includes(`${comp.name}-root.tsx`)
      ? { from: `./${comp.name}-root.tsx`, name: pascalCase(`${comp.name}-root`) }
      : undefined
  // 命中约定命名但 part 不在成员面的文件 → 软警告（疑似拼写错误或待注册槽），不阻断；同名主文件豁免
  for (const f of files) {
    if (
      f === `${comp.name}.tsx` ||
      !f.startsWith(`${comp.name}-`) ||
      !f.endsWith('.tsx') ||
      f.endsWith('.legacy.tsx') ||
      f.endsWith('.stories.tsx') ||
      f.endsWith('.test.tsx')
    ) {
      continue
    }
    const part = f.slice(comp.name.length + 1, -'.tsx'.length)
    const partCamel = camelCase(part)
    if (!memberParts.includes(partCamel) && !customParts[partCamel]) {
      warn(`${comp.name}: 探测到未识别的复合文件 ${f}（${part} 不在成员面）`)
    }
  }
  return { customParts, assignTarget }
}
