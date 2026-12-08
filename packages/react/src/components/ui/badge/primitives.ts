'use client'

import { ark } from '@ark-ui/react/factory'
import type { ComponentProps } from 'react'

import { badgeRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

/**
 * Badge primitives：recipe part 绑定（anchor 锚点 / content 徽标本体）。
 *
 * `strict: false`：本体（content 槽）可脱离 Anchor 独立解析——裸徽标 / chip 内嵌
 * 不包容器也能取到本槽样式（badge 首例，见 KB components/_format §2）。
 */
const { withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(badgeRecipe, {
  name: 'Badge',
  strict: false,
})

export interface AnchorProps extends ComponentProps<typeof Anchor> {}
export interface ContentProps extends ComponentProps<typeof Content> {}

export const Anchor = withProvider(ark.div, 'anchor')

export const Content = withContext(ark.div, 'content')

export const partAttrs = createPartAttrs(badgeRecipe, 'badge')

export { usePartProps, useStyleContext }
