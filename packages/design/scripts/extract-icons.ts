/**
 * iconify 图标提取库：全名清单 → 结构化图标数据。
 *
 * 单源定位：design 持有 @iconify 依赖（未来 react/vue 共用图标上游），
 * 对外只提供「提取」职责——输入全名字面量清单（如 'tabler:language'，
 * VSCode Iconify IntelliSense 可直接预览），返回框架无关的节点树数据，
 * **不写任何文件**。框架产物（React/Vue 组件源码）由各框架包自己的
 * codegen 渲染落盘。
 *
 * 失败契约：清单条目不存在于集合时直接抛错（生成期暴露，不静默丢弃）。
 */

import iconifyCollections from '@iconify/json/collections.json'
import type { IconifyJSON } from '@iconify/types'
import { getIcons, minifyIconSet, validateIconSet } from '@iconify/utils'

// ============================================================
// 提取产物类型（框架无关数据）
// ============================================================

/** 解析产物节点：元素（attrs 保序，名称已转 camelCase；`aria-`/`data-` 保持原样）或文本 */
export type BodyNode = ElNode | { kind: 'text'; value: string }
export interface ElNode {
  kind: 'el'
  tag: string
  attrs: Record<string, string>
  children: BodyNode[]
}

/** 单个图标提取产物：原文与节点树同载，网格尺寸已归一（必有值） */
export interface IconRecord {
  /** iconify 全名（prefix:name） */
  fullName: string
  /** iconify 原始 body（SVG 路径/元素字符串；DOM parity 测试的独立参照源） */
  body: string
  /** body 解析后的节点树（框架无关结构化数据） */
  nodes: BodyNode[]
  /** 网格宽（icon.width → 集合默认 → 24 已归一） */
  w: number
  /** 网格高（同上） */
  h: number
}

// ============================================================
// 提取主入口
// ============================================================

/** @iconify/json 包内集合元数据：部分上游集合缺 set 级尺寸时的离线兜底；方形集合只写 height */
const ICONIFY_COLLECTION_SIZES = iconifyCollections as Record<string, { width?: number; height?: number }>

/**
 * 从 iconify 集合提取图标数据。
 *
 * 按前缀分组读取 `@iconify/json/json/<prefix>.json`，校验后逐条核对
 * 存在性（缺条目抛错带完整缺失清单），minify 并解析为节点树返回。
 *
 * @param names - iconify 全名清单（如 'tabler:menu-2'）；当前支持
 *   @iconify/json 官方集合，非默认源集合未来再扩展显式路径参数
 */
export async function extractIconRecords(names: readonly string[]): Promise<IconRecord[]> {
  if (names.length === 0) {
    throw new Error('[icons-extract] 图标清单为空：至少需要一个全名条目')
  }

  // 全名 → 前缀分组（保持首次出现顺序）
  const groups = new Map<string, string[]>()
  for (const fullName of names) {
    const [prefix, name] = fullName.split(':')
    if (prefix === undefined || name === undefined || name === '') {
      throw new Error(`[icons-extract] 图标全名格式错误：${JSON.stringify(fullName)}（期望 'prefix:name'）`)
    }
    const bucket = groups.get(prefix)
    if (bucket === undefined) groups.set(prefix, [name])
    else bucket.push(name)
  }

  const records: IconRecord[] = []

  for (const [prefix, groupNames] of groups) {
    const packagePath = `@iconify/json/json/${prefix}.json`
    const rawData = (await import(import.meta.resolve(packagePath)).then((m) => m.default ?? m)) as IconifyJSON
    const validated = validateIconSet(rawData) as IconifyJSON
    const subset = getIcons(validated, groupNames)

    if (subset === null) {
      throw new Error(`[icons-extract] 集合 ${packagePath} 提取结果为空，请检查图标名称是否存在于该图标集中`)
    }

    // 逐条显式核对：请求了但集合中不存在的图标立即抛错，不静默丢弃
    const missing = groupNames.filter((name) => !(name in subset.icons))
    if (missing.length > 0) {
      throw new Error(`[icons-extract] 图标不存在于 ${packagePath}：${missing.map((n) => `${prefix}:${n}`).join(', ')}`)
    }

    minifyIconSet(subset)

    const [defaultWidth, defaultHeight] = resolveDefaultSize(prefix, subset)
    for (const name of groupNames) {
      const icon = subset.icons[name]
      if (icon === undefined) continue // 上方已核对，防御性兜底
      records.push({
        fullName: `${prefix}:${name}`,
        body: icon.body,
        nodes: parseBody(icon.body),
        w: icon.width ?? defaultWidth,
        h: icon.height ?? defaultHeight,
      })
    }
  }

  return records
}

/**
 * 解析图标集默认网格尺寸（优先级：源 set 级 → collections.json → 24）
 */
function resolveDefaultSize(prefix: string, iconSet: IconifyJSON): [number, number] {
  const collection = ICONIFY_COLLECTION_SIZES[prefix]
  const width = iconSet.width ?? collection?.width ?? collection?.height ?? 24
  const height = iconSet.height ?? collection?.height ?? collection?.width ?? 24
  return [width, height]
}

// ============================================================
// XML body → 节点树（框架无关数据解析）
// ============================================================

const NAME_RE = /[A-Za-z_:][A-Za-z0-9_.:-]*/y

/** 属性名转 camelCase（Vue JSX 与 React 一致）；`aria-`/`data-` 按规范保持原样 */
function toCamelPropName(name: string): string {
  if (name.startsWith('aria-') || name.startsWith('data-')) return name
  return name.replace(/[-:]([a-z0-9])/g, (_, ch: string) => ch.toUpperCase())
}

const NAMED_ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
}

const ENTITY_RE = /&(?:#(\d+)|#[xX]([0-9a-fA-F]+)|([a-zA-Z][a-zA-Z0-9]*));/g

/** 数字字符引用解码；0 / 代理区 / 超界替换为 U+FFFD（HTML 规范行为） */
function decodeCharRef(dec: string | undefined, hex: string | undefined): string {
  const code = Number(dec ?? `0x${hex}`)
  if (!Number.isInteger(code) || code <= 0 || code > 0x10ffff || (code >= 0xd800 && code <= 0xdfff)) {
    return '\u{FFFD}'
  }
  return String.fromCodePoint(code)
}

function decodeEntities(raw: string): string {
  if (!raw.includes('&')) return raw
  return raw.replace(ENTITY_RE, (original, dec?: string, hex?: string, name?: string) => {
    if (name) return NAMED_ENTITIES[name] ?? original
    return decodeCharRef(dec, hex)
  })
}

function fail(body: string, pos: number, reason: string): never {
  throw new Error(`[icons-extract] body 解析失败: ${reason}（@${pos}，附近内容 "${body.slice(pos, pos + 40)}"）`)
}

/**
 * 解析受控 iconify body 为节点树；结构破损即抛错（上游清洗产物被破坏时在生成期暴露）
 */
export function parseBody(body: string): BodyNode[] {
  let pos = 0

  function parseName(): string {
    NAME_RE.lastIndex = pos
    const matched = NAME_RE.exec(body)?.[0]
    if (matched === undefined) fail(body, pos, '期望元素或属性名')
    pos = NAME_RE.lastIndex
    return matched
  }

  function skipWs(): void {
    while (pos < body.length && /\s/.test(body.charAt(pos))) pos++
  }

  /** 解析到 `</stopper>` 并消费之；顶层以 null 调用，遇到结束标签即结构错误 */
  function parseNodes(stopper: string | null): BodyNode[] {
    const nodes: BodyNode[] = []
    for (;;) {
      const lt = body.indexOf('<', pos)
      if (lt === -1) {
        if (stopper !== null) fail(body, pos, `缺少结束标签 </${stopper}>`)
        if (pos < body.length) nodes.push({ kind: 'text', value: decodeEntities(body.slice(pos)) })
        return nodes
      }
      if (lt > pos) nodes.push({ kind: 'text', value: decodeEntities(body.slice(pos, lt)) })
      pos = lt

      if (body.startsWith('<!--', pos)) {
        const end = body.indexOf('-->', pos + 4)
        if (end === -1) fail(body, pos, '未闭合注释')
        pos = end + 3
        continue
      }
      if (body.startsWith('</', pos)) {
        pos += 2
        const name = parseName()
        skipWs()
        if (body.charAt(pos) !== '>') fail(body, pos, '结束标签语法错误')
        pos++
        if (stopper === null) fail(body, pos, `多余的结束标签 </${name}>`)
        if (name !== stopper) fail(body, pos, `标签错配：期望 </${stopper}>，实际 </${name}>`)
        return nodes
      }
      if (body.startsWith('<!', pos) || body.startsWith('<?', pos)) {
        fail(body, pos, '不支持 DOCTYPE/CDATA/处理指令')
      }

      pos++ // 越过 '<'
      const tag = parseName()
      const attrs: Record<string, string> = {}
      let selfClosing = false
      for (;;) {
        skipWs()
        const ch = body.charAt(pos)
        if (ch === '') fail(body, pos, `标签 <${tag}> 未闭合`)
        if (ch === '/') {
          if (body.charAt(pos + 1) !== '>') fail(body, pos, '自闭合语法错误')
          selfClosing = true
          pos += 2
          break
        }
        if (ch === '>') {
          pos++
          break
        }
        const attr = toCamelPropName(parseName())
        skipWs()
        if (body.charAt(pos) === '=') {
          pos++
          skipWs()
          const quote = body.charAt(pos)
          if (quote !== '"' && quote !== "'") fail(body, pos, '属性值缺少引号')
          pos++
          const end = body.indexOf(quote, pos)
          if (end === -1) fail(body, pos, '属性值未闭合')
          if (!(attr in attrs)) attrs[attr] = decodeEntities(body.slice(pos, end)) // 重复属性首见优先，与浏览器一致
          pos = end + 1
        } else {
          attrs[attr] = '' // 无值属性 = 空串，与浏览器解析一致
        }
      }

      if (selfClosing) {
        nodes.push({ kind: 'el', tag, attrs, children: [] })
      } else {
        nodes.push({ kind: 'el', tag, attrs, children: parseNodes(tag) })
      }
    }
  }

  return parseNodes(null)
}
