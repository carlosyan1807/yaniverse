import ts from 'typescript'

const PLACEHOLDER = /\{\{([A-Za-z0-9_-]+)\}\}/g

interface CommentRange {
  pos: number
  end: number
}

/** 收集 TSX 源码里的注释区间；只用来定位模板，不解析 starlight-codeblocks 指令。 */
function collectCommentRanges(source: string): CommentRange[] {
  const sourceFile = ts.createSourceFile('example.tsx', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  const ranges = new Map<string, CommentRange>()

  const add = (range: ts.CommentRange | undefined) => {
    if (range) ranges.set(`${range.pos}:${range.end}`, { pos: range.pos, end: range.end })
  }

  const visit = (node: ts.Node) => {
    for (const position of [node.pos, node.end]) {
      for (const range of ts.getLeadingCommentRanges(source, position) ?? []) add(range)
      for (const range of ts.getTrailingCommentRanges(source, position) ?? []) add(range)
    }
    for (const child of node.getChildren(sourceFile)) visit(child)
  }

  visit(sourceFile)
  return [...ranges.values()].sort((left, right) => left.pos - right.pos)
}

/** 示例源码注释里引用的文案键（去重，保持出现顺序）。 */
export function exampleTextKeys(source: string): string[] {
  const keys = new Set<string>()
  for (const range of collectCommentRanges(source)) {
    const body = source.slice(range.pos, range.end)
    for (const match of body.matchAll(PLACEHOLDER)) {
      const key = match[1]
      if (key) keys.add(key)
    }
  }
  return [...keys]
}

/**
 * 替换源码注释里的 `{{key}}`。
 *
 * 只处理注释区间，指令文本仍由 starlight-codeblocks 自己解析：`[!callout]`、
 * `[!annotate]` 以及以后新增的任何带文本指令都不需要在这里登记。源码中
 * JSX 的 `style={{ ... }}` 等普通表达式不会进入这里。
 */
export function localizeExampleSource(
  source: string,
  texts: Readonly<Record<string, string>>,
  exampleName: string,
): string {
  const ranges = collectCommentRanges(source)
  if (ranges.length === 0) return source

  let output = ''
  let cursor = 0
  for (const range of ranges) {
    output += source.slice(cursor, range.pos)
    const comment = source.slice(range.pos, range.end)
    output += comment.replace(PLACEHOLDER, (placeholder, key: string) => {
      if (!Object.hasOwn(texts, key)) {
        throw new Error(`[examples] 示例「${exampleName}」缺少注解文案「${key}」（${placeholder}）`)
      }
      const text = texts[key]
      if (typeof text !== 'string' || text.trim() === '') {
        throw new Error(`[examples] 示例「${exampleName}」的注解文案「${key}」为空`)
      }
      return text
    })
    cursor = range.end
  }
  return output + source.slice(cursor)
}
