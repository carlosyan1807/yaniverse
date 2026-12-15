import { PinInput } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import ControlledExample from './examples/controlled.tsx'
import MaskedExample from './examples/masked.tsx'
import StatesExample from './examples/states.tsx'

const meta = preview.meta({
  component: PinInput,
})

export const Basic = meta.story({ render: BasicExample })
export const Controlled = meta.story({ render: ControlledExample })
export const Masked = meta.story({ render: MaskedExample })
export const States = meta.story({ render: StatesExample })
