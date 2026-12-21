import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, resolve, sep } from 'node:path'

import { REACT_ROOT } from '../shared.ts'
import type { Check } from './types.ts'

/**
 * part 条件渲染写法巡检（只报不改）。
 *
 * 动机：仓内「某个 prop 决定是否渲染 / 渲染哪个」的写法长期混用
 * `x !== false` / `x != null` / `x !== undefined` / `x === true` / `x &&` 五种口径，
 * 同一语义在不同件里写法不同，读代码时要翻好几个文件确认。
 *
 * 判据只有三条（2026-11-21 定），其余写法**只统计、不判错**——个人习惯不该被脚本管：
 *   ① 三态开关（`T | false`）→ `x !== false`
 *   ② 二态内容（`T | undefined`）→ `x != null`
 *   ③ DOM 契约（受控/非受控等）→ `x !== undefined` + 注释
 * 因此本脚本唯一的「输出价值」是：把**同一文件里规则档与其它写法混用**的位置指出来，
 * 让人读代码不用来回翻文件。脚本不改代码、恒 exit 0。
 */

const COMPONENTS = join(REACT_ROOT, 'src', 'components')

/** 语义档：一个档对应一种「这个值的含义」，而不是一种运算符。 */
type Semantic =
  | 'default-on' // x !== false：缺省开，显式 false 关
  | 'boolean-on' // x === true：缺省关，显式 true 开
  | 'optional-loose' // x != null：有内容才渲染（宽松）
  | 'optional-null' // x !== null：只挡 null
  | 'optional-undefined' // x !== undefined：只挡 undefined
  | 'negation' // !x：反向布尔
  | 'none-check' // x === undefined / x === false：判空/判关后再渲染
  | 'truthiness' // x &&：直接取真值

interface Hit {
  file: string
  line: number
  semantic: Semantic
  condition: string
  text: string
}

/** 三条规则档（其余档只是统计口径，不是「错」） */
const RULE: ReadonlySet<Semantic> = new Set<Semantic>(['default-on', 'optional-loose', 'optional-undefined'])

const LABEL: Record<Semantic, string> = {
  'default-on': 'x !== false  （缺省开，显式关）',
  'boolean-on': 'x === true   （缺省关，显式开）',
  'optional-loose': 'x != null      （宽松判空）',
  'optional-null': 'x !== null     （只挡 null）',
  'optional-undefined': 'x !== undefined（只挡 undefined）',
  negation: '!x            （反向布尔）',
  'none-check': 'x === false / x === undefined（判后再渲染）',
  truthiness: 'x &&          （直接取真值）',
}

function classify(condition: string): Semantic | undefined {
  const c = condition.trim()
  if (/!==\s*false$/.test(c)) return 'default-on'
  if (/===\s*true$/.test(c)) return 'boolean-on'
  if (/!=\s*null$/.test(c)) return 'optional-loose'
  if (/!==\s*null$/.test(c)) return 'optional-null'
  if (/!==\s*undefined$/.test(c)) return 'optional-undefined'
  if (/===\s*false$/.test(c) || /===\s*undefined$/.test(c)) return 'none-check'
  if (c.startsWith('!')) return 'negation'
  // 纯标识符 / 成员访问 / 调用：取真值
  if (/^[A-Za-z_$][\w$]*(?:\??\.[A-Za-z_$][\w$]*)*$/.test(c)) return 'truthiness'
  return undefined
}

/** 从一个 `{` 之后的位置起，取出条件表达式（到 `&&` / `?` 为止，括号配平）。 */
function readCondition(source: string, start: number): { condition: string; end: number } | undefined {
  let depth = 0
  for (let i = start; i < source.length; i += 1) {
    const ch = source[i]
    if (ch === '(' || ch === '[' || ch === '{') depth += 1
    else if (ch === ')' || ch === ']' || ch === '}') {
      if (depth === 0) return undefined
      depth -= 1
    } else if (depth === 0 && (source.startsWith('&&', i) || ch === '?')) {
      return { condition: source.slice(start, i), end: i }
    }
  }
  return undefined
}

function walk(dir: string): string[] {
  const out: string[] = []
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    const stat = statSync(full)
    if (stat.isDirectory()) {
      if (entry === '__tests__' || entry === 'stories' || entry === 'node_modules') continue
      out.push(...walk(full))
    } else if (entry.endsWith('.tsx') && !entry.endsWith('.stories.tsx')) {
      out.push(full)
    }
  }
  return out
}

function scan(file: string): Hit[] {
  const source = readFileSync(file, 'utf8')
  const hits: Hit[] = []
  const rel = relative(REACT_ROOT, file).split(sep).join('/')

  for (let i = 0; i < source.length; i += 1) {
    if (source[i] !== '{') continue
    const parsed = readCondition(source, i + 1)
    if (!parsed) continue
    const semantic = classify(parsed.condition)
    if (!semantic) continue
    const line = source.slice(0, i).split('\n').length
    hits.push({
      file: rel,
      line,
      semantic,
      condition: parsed.condition.trim().replace(/\s+/g, ' '),
      text:
        source
          .slice(i, i + 80)
          .split('\n')[0]
          ?.trim() ?? '',
    })
  }
  return hits
}

export const partConditionsCheck = {
  id: 'part-conditions',
  description: '统计 part 条件渲染写法分布（诊断，不判错）',
  gate: false,
  run(args: readonly string[]) {
    const verbose = args.includes('--verbose')
    const dirs = args.filter((arg) => !arg.startsWith('--'))
    const targets = dirs.length > 0 ? dirs.map((dir) => resolve(process.cwd(), dir)) : [COMPONENTS]

    const hits = targets.flatMap((dir) => walk(dir).flatMap(scan))
    if (hits.length === 0) {
      console.log('未发现条件渲染表达式。')
      return
    }

    const bySemantic = new Map<Semantic, number>()
    const byFile = new Map<string, Set<Semantic>>()
    const countByFile = new Map<string, number>()

    for (const hit of hits) {
      bySemantic.set(hit.semantic, (bySemantic.get(hit.semantic) ?? 0) + 1)
      const set = byFile.get(hit.file) ?? new Set<Semantic>()
      set.add(hit.semantic)
      byFile.set(hit.file, set)
      countByFile.set(hit.file, (countByFile.get(hit.file) ?? 0) + 1)
    }

    console.log(`\n条件渲染表达式共 ${hits.length} 处，分布在 ${byFile.size} 个文件\n`)
    console.log('规则档（三条判据）：')
    for (const semantic of Object.keys(LABEL) as Semantic[]) {
      if (!RULE.has(semantic)) continue
      const count = bySemantic.get(semantic) ?? 0
      const bar = '█'.repeat(Math.round((count / hits.length) * 40))
      console.log(`  ${LABEL[semantic].padEnd(34)} ${String(count).padStart(4)}  ${bar}`)
    }

    console.log('\n其它写法（仅统计，不判错）：')
    for (const semantic of Object.keys(LABEL) as Semantic[]) {
      if (RULE.has(semantic)) continue
      const count = bySemantic.get(semantic) ?? 0
      console.log(`  ${LABEL[semantic].padEnd(34)} ${String(count).padStart(4)}`)
    }

    const mixed = [...byFile.entries()]
      .filter(([, semantics]) => semantics.size >= 2 && [...semantics].some((x) => RULE.has(x)))
      .sort((a, b) => b[1].size - a[1].size || (countByFile.get(b[0]) ?? 0) - (countByFile.get(a[0]) ?? 0))

    console.log(`\n规则档与其它写法混用的文件：${mixed.length} 个`)
    for (const [file, semantics] of mixed) {
      console.log(`  ${file}  [${[...semantics].join(', ')}]`)
    }

    if (verbose) {
      console.log('\n逐条明细：')
      for (const hit of hits) {
        console.log(`  ${hit.file}:${hit.line}  ${hit.semantic.padEnd(12)} ${hit.condition}`)
      }
    }
  },
} satisfies Check
