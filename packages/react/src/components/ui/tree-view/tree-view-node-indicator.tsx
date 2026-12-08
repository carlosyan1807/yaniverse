'use client'

import type { ComponentProps } from 'react'

import { dataAttr } from '#/components/shared/index.ts'

import { partAttrs, usePartProps, useTreeViewNodeContext } from './primitives.ts'

export interface TreeViewNodeIndicatorProps extends ComponentProps<'div'> {}

/**
 * 行指示器（伪 v6 `NodeIndicator`）：
 *
 * v5（zag 1.47）没有该 ark part（只有 ItemIndicator/BranchIndicator，语义分叉），
 * 这里用注册表 `customParts.nodeIndicator` 桥接出稳定 part 名 + 本件文件探测换源。
 *
 * - **单一背景层**：行 hover 与 selected 共用（`group-hover` + `data-selected` 矩阵色），
 *   宽度天然同轴（`indicatorFit` 轴：flush 整行 / indent 避让缩进）；
 * - item/branch 通用：读 `useTreeViewNodeContext()` 输出 `data-selected` / `data-focus` /
 *   `data-disabled`（v5 无 data-scope/data-part，锚点由 `partAttrs` 自挂）；
 * - 装饰层：`aria-hidden` + `pointer-events-none`。
 *
 * v6 迁移（zga 2.0）：内部替换为 `NodeIndicator type="selected"`（选中底），
 * hover 层由 `NodeIndicator type="expanded"`（always visible）承担；公共 API 不变。
 *
 * @element div
 */
export function TreeViewNodeIndicator({ className, style, ...rest }: TreeViewNodeIndicatorProps) {
  // 手动消费 part：槽样式与 classNames / styles 通道一起合并（twMerge 顺序合并，近处更强）
  const { partClassName, partStyle } = usePartProps('nodeIndicator', { className, style })
  const { selected, disabled, focused } = useTreeViewNodeContext()

  return (
    <div
      {...partAttrs.nodeIndicator}
      aria-hidden
      data-selected={dataAttr(selected)}
      data-disabled={dataAttr(disabled)}
      data-focus={dataAttr(focused)}
      {...rest}
      className={partClassName}
      style={partStyle}
    />
  )
}

TreeViewNodeIndicator.displayName = 'TreeViewNodeIndicator'
