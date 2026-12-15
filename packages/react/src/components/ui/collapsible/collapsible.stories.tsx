import { Collapsible } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import ControlledExample from './examples/controlled.tsx'
import DisabledExample from './examples/disabled.tsx'

const meta = preview.meta({
  component: Collapsible,
})

export const Basic = meta.story({ render: BasicExample })
export const Controlled = meta.story({ render: ControlledExample })
export const Disabled = meta.story({ render: DisabledExample })
