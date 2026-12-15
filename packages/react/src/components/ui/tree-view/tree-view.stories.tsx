import { TreeView } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import CheckboxTreeExample from './examples/checkbox-tree.tsx'
import CustomRowsExample from './examples/custom-rows.tsx'
import GroupedZonesExample from './examples/grouped-zones.tsx'
import type { TreeNode } from './examples/shared.tsx'
import { collection } from './examples/shared.tsx'
import SizesExample from './examples/sizes.tsx'
import VariantExample from './examples/variant.tsx'
import WithDescriptionExample from './examples/with-description.tsx'

const meta = preview.meta({
  component: TreeView<TreeNode>,
  args: { collection: collection },
})

export const Basic = meta.story({ render: BasicExample })
export const Variant = meta.story({ render: VariantExample })
export const Sizes = meta.story({ render: SizesExample })
export const WithDescription = meta.story({ render: WithDescriptionExample })
export const CheckboxTree = meta.story({ render: CheckboxTreeExample })
export const CustomRows = meta.story({ render: CustomRowsExample })
/**
 * 分区壳（div 三元组）+ `Node` 多节点入口（`nodeIds`）：静态 div 包住 collection 的任意
 * 子树集合——分区是渲染层组合（collection 无 group 概念），壳内放哪些子树由 nodeIds
 * 逐个提名，tree-view 永不「识别」分区。Group 三件已删（纯装饰，machine 零引用），
 * 故事用裸 div 示范（壳挂 role=group = role=tree 合法子级）。
 *
 * 验证点：
 * - div 壳零 machine 绑定（DOM 常驻、无开合态），aria-hidden
 *   引导线由替换件补齐（原 machine part 无 aria-hidden，a11y tree 露 generic）
 * - **每组多节点的路线 = `nodeIds` 数组一次提名 + render 只写一份**（N 棵子树共用
 *   递归分派；单成员仍可用 `nodeId` 单值语法糖）
 * - DOM 序 = 提名序（非 collection 序）；各区成员不重不漏 = DOM↔collection 1:1
 */
export const GroupedZones = meta.story({ render: GroupedZonesExample })
