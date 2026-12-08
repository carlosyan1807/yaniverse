'use client'

import { ark } from '@ark-ui/react/factory'
import type { ComponentProps } from 'react'

import { kbdRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

/**
 * Kbd primitives：单 recipe 四槽绑定。
 *
 * 家族图谱（两套父子 + 一条继承链）：
 * - 排布族：Group（provider）> Separator（consumer）——分隔符只允许直放组下；
 * - 按键族：Root（consumer，组内外统一的单键盒）> 内部 KeyLabel
 *  （`<abbr title>` 展开，糖的内部实现，不进公共面——prose 行内键提示
 *   请用 Kbd 糖，裸 abbr 无键帽 chrome 不予公开）；
 * - 继承链：Group 的 variant/size/appearance 经 StyleContext 流入 Root（显式优先）；
 *   useGlyphs 走 KbdGroupOptionsContext（行为通道），Kbd 糖消费自身值做解析。
 * 放错位置由 validate-structure.ts 在 dev 警告（不阻断，shell 先例）。
 */
const { withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(kbdRecipe, {
  name: 'Kbd',
  strict: false,
})

export const Group = withProvider(ark.kbd, 'group')

export const Root = withContext(ark.kbd, 'root')

export const KeyLabel = withContext(ark.abbr, 'keyLabel')

export const Separator = withContext(ark.span, 'separator')

export const partAttrs = createPartAttrs(kbdRecipe, 'kbd')

export { usePartProps, useStyleContext }

export interface GroupProps extends ComponentProps<typeof Group> {}

export interface RootProps extends ComponentProps<typeof Root> {}

export interface KeyLabelProps extends ComponentProps<typeof KeyLabel> {}

export interface SeparatorProps extends ComponentProps<typeof Separator> {}
