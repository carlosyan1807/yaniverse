'use client'

import { injectBuiltin } from '#/components/shared/index.ts'

import type { RootProps } from './primitives.ts'
import { HiddenInput, Root } from './primitives.ts'

export interface TagsInputRootProps extends RootProps {}

/**
 * 自动在末尾内置隐藏输入框。
 *
 * `TagsInput` 即此组件；组合其他部件时直接在 children 内使用 `TagsInput.Control` 等。
 *
 * @element div
 */
export function TagsInputRoot({ asChild, children, ...rest }: TagsInputRootProps) {
  // 隐藏输入框承载标签值与 Field 关联信息，固定在末尾，避免打断 Control 内的视觉顺序。
  const injected = injectBuiltin({ asChild, children, builtin: <HiddenInput />, name: 'TagsInputRoot' })

  return (
    <Root {...rest} asChild={injected.asChild}>
      {injected.children}
    </Root>
  )
}

TagsInputRoot.displayName = 'TagsInputRoot'
