import { TagsInput } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import ControlledExample from './examples/controlled.tsx'
import LimitsExample from './examples/limits.tsx'
import StatesExample from './examples/states.tsx'

const meta = preview.meta({
  component: TagsInput,
})

export const Basic = meta.story({ render: BasicExample })
export const Controlled = meta.story({ render: ControlledExample })
export const Limits = meta.story({ render: LimitsExample })
export const States = meta.story({ render: StatesExample })
