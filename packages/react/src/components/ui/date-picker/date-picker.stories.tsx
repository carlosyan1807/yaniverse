import { DatePicker } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import ControlledExample from './examples/controlled.tsx'
import ModesExample from './examples/modes.tsx'

const meta = preview.meta({
  component: DatePicker,
})

export const Basic = meta.story({ render: BasicExample })
export const Modes = meta.story({ render: ModesExample, parameters: { layout: 'padded' } })
export const Controlled = meta.story({ render: ControlledExample })
