import { Swap } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import ControlledExample from './examples/controlled.tsx'
import InitiallyOnExample from './examples/initially-on.tsx'

const meta = preview.meta({
  component: Swap,
})

export const Basic = meta.story({ render: BasicExample })
export const InitiallyOn = meta.story({ render: InitiallyOnExample })
/**
 * 机器无内部态、无点击翻转（root 纯展示 span，无 role）——显隐由 `swap` prop 驱动，
 * 切换语义归应用层 state（presence 显隐，非条件渲染）。
 */
export const Controlled = meta.story({ render: ControlledExample })
