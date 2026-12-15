import { Tooltip } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import AssemblyExample from './examples/assembly.tsx'
import BasicExample from './examples/basic.tsx'
import DisabledTriggersExample from './examples/disabled-triggers.tsx'
import PlacementExample from './examples/placement.tsx'
import VariantsExample from './examples/variants.tsx'

const meta = preview.meta({
  component: Tooltip,
})

export const Basic = meta.story({ render: BasicExample })
export const Placement = meta.story({ render: PlacementExample })
export const Variants = meta.story({ render: VariantsExample, parameters: { layout: 'padded' } })
/**
 * 禁用触发器矩阵：每行同一禁用实例 × `showWhenDisabled` 关/开对照。
 *
 * 实证结论（zag connect 源码）：
 * - 原生 `disabled`（Button、Tabs.Trigger、Menu.Trigger）：事件死区，wrapper 必需；
 * - `aria/data-disabled`（Checkbox、Switch、Menu.Item）：事件照发，包不包都弹，列对照仅证明无害。
 */
export const DisabledTriggers = meta.story({
  render: DisabledTriggersExample,
  parameters: { layout: 'padded' },
})
/**
 * 自拼装：完全体覆盖不到时，用 Root / Trigger / Content 直组。
 * 下例 = 完全体 `content + showWhenDisabled` 的等价展开。
 */
export const Assembly = meta.story({ render: AssemblyExample })
