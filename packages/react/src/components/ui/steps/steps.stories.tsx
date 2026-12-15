import { Steps } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import ControlledExample from './examples/controlled.tsx'
import LinearExample from './examples/linear.tsx'
import VerticalExample from './examples/vertical.tsx'

const meta = preview.meta({
  component: Steps,
})

export const Basic = meta.story({ render: BasicExample })
export const Controlled = meta.story({ render: ControlledExample })
export const Linear = meta.story({ render: LinearExample })
export const Vertical = meta.story({ render: VerticalExample })
