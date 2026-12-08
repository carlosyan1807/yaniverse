'use client'

import type { ReactNode } from 'react'

import { walkChildren } from '#/utils/walk-children.ts'
import { warning } from '#/utils/warning.ts'

export interface ValidateItemTextOptions {
  /** 待校验的 Item 子内容 */
  children: ReactNode
  /** 承载可访问名的文本件（`RadioGroup.ItemText` / `SegmentGroup.ItemText` 本体） */
  textPart: unknown
  /** 警告来源标识（如 `RadioGroupItem`） */
  owner: string
  /** 文本件的公共名，用于文案（如 `RadioGroup.ItemText`） */
  textPartName: string
}

/**
 * 校验 Item 内文本锚点（dev-only，不阻断渲染）。
 *
 * 机器的隐藏输入框用 `aria-labelledby` 指向 `ItemText` 的 `id`（`radio-group.connect` 的
 * `getItemHiddenInputProps`），所以一个 Item 内**恰好一个** `ItemText` 才是合法的：
 * - 0 个 → `aria-labelledby` 悬空，可访问名退化为整行文本（描述、角标都会被读进去）；
 * - 多个 → 多个元素抢同一个 `id`，`aria-labelledby` 指向重复 id。
 *
 * 与 `ui/kbd/validate-structure.ts` 的区别：那边只穿透 `Fragment`，因为查的是「自家部件有没有越界」；
 * 这里必须全量下钻，因为应用层可以把 `ItemText` 包在任意包装件里（如 `Badge.Anchor`）。
 *
 * @param options - 见 {@link ValidateItemTextOptions}
 * @example
 * ```ts
 * useEffect(() => {
 *   if (process.env.NODE_ENV !== 'production') {
 *     validateItemText({ children, textPart: ItemText, owner: 'RadioGroupItem', textPartName: 'RadioGroup.ItemText' })
 *   }
 * }, [children])
 * ```
 */
export function validateItemText(options: ValidateItemTextOptions): void {
  const { children, textPart, owner, textPartName } = options
  let count = 0

  walkChildren(children, {
    visit: (child) => {
      if (child.type === textPart) {
        count += 1
        return 'skip'
      }
      return 'descend'
    },
  })

  if (count === 0) {
    warning(
      owner,
      `本项没有 <${textPartName}>：可访问名会回退到整行文本（描述、角标都会被读进去）。请把标题包进 <${textPartName}>。`,
    )
    return
  }

  if (count > 1) {
    warning(
      owner,
      `本项渲染了 ${count} 个 <${textPartName}>：它们抢同一个 id，aria-labelledby 会指向重复 id。只保留一个。`,
    )
  }
}
