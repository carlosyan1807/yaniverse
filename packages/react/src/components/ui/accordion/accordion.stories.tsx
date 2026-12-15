import { Accordion } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import ControlledExample from './examples/controlled.tsx'
import DisabledExample from './examples/disabled.tsx'
import FullWidthExample from './examples/full-width.tsx'
import MultipleExample from './examples/multiple.tsx'

const meta = preview.meta({
  component: Accordion,
})

export const Basic = meta.story({ render: BasicExample })
export const Controlled = meta.story({ render: ControlledExample })
export const Multiple = meta.story({ render: MultipleExample })
export const Disabled = meta.story({ render: DisabledExample })
export const FullWidth = meta.story({ render: FullWidthExample })
