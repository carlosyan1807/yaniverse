/**
 * 自创组件规范检查 —— KB `components/_format` 的机械兜底。
 *
 * 范围：registry 中 `form: 'custom'` 且 `conformed` 的组件（改造一批、登记一批）。
 * 语义：登记即承诺合规——本脚本对登记组件做静态断言，违规即 exit 1；
 * 未改造存量不在范围（避免长期红灯）。
 *
 * 与 gen-primitives.ts 的关系：只共享 `primitives-registry.ts` 名单数据，不共享逻辑
 * （生成器负责 ark 产物生成，本脚本负责手写件规范，互不牵制）。
 *
 * 用法：tsx scripts/check-custom-components.ts
 */
import fs from 'node:fs'
import path from 'node:path'

import { checkPartElements } from './lib/part-elements.ts'
import { fail, ok } from './lib/report.ts'
import type { PrimitiveComponent } from './primitives-registry.ts'
import { REGISTRY } from './primitives-registry.ts'

const UI_DIR = path.resolve(import.meta.dirname, '../src/components/ui')

/** 命名禁令：材料层用短名（Root/Part），公共面用 `Xxx` + `XxxPart`，禁止自造类别名 */
const BANNED_SYMBOLS: Array<{ pattern: RegExp; why: string }> = [
  { pattern: /\b[A-Z]\w*Primitive\b/g, why: '材料层用短名即可，禁止 XxxPrimitive 类命名' },
  { pattern: /\b[A-Z]\w*Compound\b/g, why: '单套公共面用 Object.assign，禁止 XxxCompound 类命名' },
]

/** 目录内参与检查的源码文件（stories / 测试 / legacy 静默排除） */
function sourceFiles(dir: string): string[] {
  return fs
    .readdirSync(dir)
    .filter(
      (f) =>
        (f.endsWith('.ts') || f.endsWith('.tsx')) && !/\.(stories|test)\.tsx?$/.test(f) && !f.endsWith('.legacy.tsx'),
    )
    .map((f) => path.join(dir, f))
}

interface Violation {
  component: string
  file: string
  rule: string
  detail: string
}

function checkComponent(comp: PrimitiveComponent): Violation[] {
  const out: Violation[] = []
  const dir = path.join(UI_DIR, comp.name)
  const report = (file: string, rule: string, detail: string) => out.push({ component: comp.name, file, rule, detail })

  if (!fs.existsSync(dir)) {
    report(comp.name, '目录', `src/components/ui/${comp.name}/ 不存在`)
    return out
  }

  const files = sourceFiles(dir)
  for (const violation of checkPartElements({
    component: comp,
    dir,
    memberParts: [],
    tsxParts: new Set(),
    requireRegistryElements: false,
  })) {
    report(violation.file, violation.rule, violation.detail)
  }
  for (const file of files) {
    const rel = path.relative(UI_DIR, file)
    const text = fs.readFileSync(file, 'utf8')

    for (const { pattern, why } of BANNED_SYMBOLS) {
      for (const match of text.matchAll(pattern)) report(rel, '命名禁令', `${match[0]} —— ${why}`)
    }
    if (text.includes("from '@ark-ui/react'")) {
      report(rel, 'ark 导入源', "禁止根入口，走子路径（'@ark-ui/react/factory' | '@ark-ui/react/<comp>'）")
    }
  }

  const primitives = files.find((f) => f.endsWith('primitives.ts'))
  if (primitives === undefined) {
    report(`${comp.name}/primitives.ts`, '文件约定', '缺少材料层文件')
  } else {
    const text = fs.readFileSync(primitives, 'utf8')
    if (!/createStyleContext\(|styled\(/.test(text)) {
      report(`${comp.name}/primitives.ts`, '材料层形态', '须经 createStyleContext / styled 绑定 recipe')
    }
    if (!/export const partAttrs\b/.test(text)) {
      report(`${comp.name}/primitives.ts`, '部件属性', '缺少 partAttrs 导出（createPartAttrs）')
    }
    // 组合导出容错：`export { usePartProps, useStyleContext }` 等都必须认（原字面匹配会把
    // 多导出误判为缺失，table/primitives.ts 曾因此长期报红）
    if (/createStyleContext\(/.test(text) && !/export \{[^}]*\buseStyleContext\b[^}]*\}/.test(text)) {
      report(`${comp.name}/primitives.ts`, '材料层形态', '缺 useStyleContext 统一导出（export { useStyleContext }）')
    }
    // usePartProps 与 useStyleContext 同源（同一 createStyleContext 产物）：手写件漏掉它，
    // 「把槽样式并进任意 props 组合」的通道就只剩生成器产出的件能用
    if (/createStyleContext\(/.test(text) && !/export \{[^}]*\busePartProps\b[^}]*\}/.test(text)) {
      report(
        `${comp.name}/primitives.ts`,
        '材料层形态',
        '缺 usePartProps 统一导出（export { usePartProps, useStyleContext }）',
      )
    }
    if (comp.recipe === undefined || !text.includes(comp.recipe)) {
      report(
        `${comp.name}/primitives.ts`,
        'recipe 一致性',
        `未引用 registry 声明的 recipe：${comp.recipe ?? '（未声明）'}`,
      )
    }
    if (!/export (?:interface|type) \w+Props/.test(text)) {
      report(`${comp.name}/primitives.ts`, '类型形态', '槽件 Props 须以 interface（无 variants recipe 可 type）导出')
    }
  }

  if (comp.translations) {
    const translationsFile = files.find((f) => f.endsWith('translations.ts'))
    if (translationsFile === undefined) {
      report(`${comp.name}/translations.ts`, '文件约定', '声明含文案通道（translations）但缺 translations.ts')
    } else {
      const text = fs.readFileSync(translationsFile, 'utf8')
      if (!/export interface \w+Translations\b/.test(text)) {
        report(`${comp.name}/translations.ts`, 'translations 形态', '缺 `export interface CompTranslations`')
      }
      if (!/export const \w+Translations\b/.test(text)) {
        report(`${comp.name}/translations.ts`, 'translations 形态', '缺缺省表导出（`export const compTranslations`）')
      }
    }
  }

  const index = files.find((f) => f.endsWith('index.ts'))
  if (index === undefined) {
    report(`${comp.name}/index.ts`, '文件约定', '缺少公共面文件')
  } else {
    const text = fs.readFileSync(index, 'utf8')
    // 公共面形态：装配式（Object.assign + 部件 dot 键）或纯单件直出（无孤儿 Root 键）
    const pascalName = comp.name
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join('')
    if (!new RegExp(`\\b${pascalName}Props\\b`).test(text)) {
      report(`${comp.name}/index.ts`, '公共面形态', `缺 ${pascalName}Props 导出`)
    }
    // root 出口：装配式须含 root 语义键（缺省 `Root:`，registry `rootKey` 可声明语义名如 badge 的 `Anchor:`）
    // 或对应长名具名件；纯单件直出跳过（`_format` §4：dot 键仅用于 ≥2 部件）
    const rootKeyPascal = comp.rootKey ? comp.rootKey.charAt(0).toUpperCase() + comp.rootKey.slice(1) : 'Root'
    if (
      /Object\.assign\(/.test(text) &&
      !text.includes(`${pascalName}${rootKeyPascal}`) &&
      !new RegExp(`\\b${rootKeyPascal}\\s*:`).test(text)
    ) {
      report(
        `${comp.name}/index.ts`,
        '长名具名件',
        `装配式公共面缺 root 出口（${pascalName}${rootKeyPascal} 具名件或装配键 ${rootKeyPascal}:）`,
      )
    }
  }

  return out
}

const targets = REGISTRY.filter((comp) => comp.form === 'custom' && comp.conformed)
const violations = targets.flatMap(checkComponent)

if (violations.length > 0) {
  fail(`自创组件规范检查未通过（${violations.length} 项违规）`)
  for (const v of violations) {
    console.error(`  ${v.component}/${v.file}  [${v.rule}]  ${v.detail}`)
  }
  process.exit(1)
}

ok(`自创组件规范检查通过（${targets.length} 个：${targets.map((c) => c.name).join(', ')}）`)
