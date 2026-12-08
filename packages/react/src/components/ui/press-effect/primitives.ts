'use client'

import { ark } from '@ark-ui/react/factory'
import type { ComponentProps } from 'react'

import { pressEffectRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

/**
 * PressEffect primitives：双槽真实 DOM 绑定。
 *
 * - `Root`：涟漪容器（withProvider 绑 `root` 槽 + 供 ctx）。
 * - `Layer`：特效层（withContext 读 ctx 的 `effect`，免 prop drilling；
 *   圆 / 环 / 线同构，不叫 `Circle`——bar 是线不是圆）。
 * partAttrs 落在本层自有 DOM 上（root/layer 各归其位，零冲突）。
 * `useStyleContext` 按范式统一导出（当前无外部消费者）。
 */
const { withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(pressEffectRecipe, {
  name: 'PressEffect',
})

export const Root = withProvider(ark.div, 'root')

Root.displayName = 'PressEffectRoot'

export const Layer = withContext(ark.span, 'layer')

Layer.displayName = 'PressEffectLayer'

export const partAttrs = createPartAttrs(pressEffectRecipe, 'press-effect')

export { usePartProps, useStyleContext }

export interface RootProps extends ComponentProps<typeof Root> {}
export interface LayerProps extends ComponentProps<typeof Layer> {}
