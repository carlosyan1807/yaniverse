import { DateInput } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import ControlledExample from './examples/controlled.tsx'
import StatesExample from './examples/states.tsx'

const meta = preview.meta({
  component: DateInput,
})

/**
 * 段经 `DateInputSegmentContext` 逐段渲染（`Segment` 的 `segment` prop 必填）——
 * 空 `SegmentGroup` 渲染不出任何东西。
 */
export const Basic = meta.story({ render: BasicExample })
export const Controlled = meta.story({ render: ControlledExample })
export const States = meta.story({ render: StatesExample })
