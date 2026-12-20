/**
 * TypeDoc 注释与默认值的纯函数解码（不读 JSON 文件、不做 reflection 查找）。
 */

import type { JSONOutput } from 'typedoc'

/**
 * @defaultValue 内容规范化为源码文本。
 *
 * 剥两类包裹：typedoc 自动包的三反引号 code fence，以及 JSDoc 作者写的整段行内反引号
 * （作者在值两侧套一层反引号，IDE 提示里就有代码高亮；展示层直接交给 Code，不需要 markdown 包裹）。
 * 行内 code 按 Markdown 规则处理首尾等长的反引号 run：双反引号包裹、内侧带空格 padding
 * 的模板字面量默认值也会被剥到源码文本。
 */
export function normalizeDefaultValue(text: string): string | undefined {
  let value = text.trim()
  if (value === '') return undefined
  const fence = value.match(/^```[a-z]*\n([\s\S]*?)\n```$/)
  if (fence) value = fence[1]?.trim() ?? ''
  else {
    const lead = value.match(/^(`+)/)?.[1]
    const trail = value.match(/(`+)$/)?.[1]
    if (lead && trail && lead.length === trail.length) {
      value = value.slice(lead.length, -lead.length).trim()
    }
  }
  return value === '' ? undefined : value
}

/**
 * typedoc 的注释落点跟着导出形态走：`export const` 落在 reflection 本体，
 * `export function` 落在 `signatures[0]`。两个落点都认，调用方不用关心导出形态。
 * reflection 本体存在但为空对象时也回退签名（typedoc 对 function 会给空壳）。
 */
function pickComment(ref: JSONOutput.DeclarationReflection): JSONOutput.Comment | undefined {
  const hasContent = (comment: JSONOutput.Comment | undefined): boolean =>
    Boolean(comment && ((comment.summary?.length ?? 0) > 0 || (comment.blockTags?.length ?? 0) > 0))
  if (hasContent(ref.comment)) return ref.comment
  return ref.signatures?.[0]?.comment ?? ref.comment
}

/** comment → 正文 + `@deprecated` / `@since` 说明 + `@defaultValue` 声明默认值 + `@element` 渲染元素 */
export function readComment(ref: JSONOutput.DeclarationReflection): {
  description: string
  deprecated: string | undefined
  since: string | undefined
  default: string | undefined
  element: string | undefined
} {
  const comment = pickComment(ref)
  if (!comment)
    return { description: '', deprecated: undefined, since: undefined, default: undefined, element: undefined }
  const description = (comment.summary ?? [])
    .map((part) => part.text)
    .join('')
    .trim()
  const blockTags = comment.blockTags ?? []
  const tagText = (tag: string): string | undefined => {
    const found = blockTags.find((entry) => entry.tag === tag)
    if (found === undefined) return undefined
    return (found.content ?? [])
      .map((part) => part.text)
      .join('')
      .trim()
  }
  const defaultValue = blockTags.find((tag) => tag.tag === '@defaultValue')
  const defaultText = (defaultValue?.content ?? [])
    .map((part) => part.text)
    .join('')
    .trim()
  return {
    description,
    deprecated: tagText('@deprecated'),
    since: tagText('@since'),
    default: normalizeDefaultValue(defaultText),
    element: tagText('@element'),
  }
}
