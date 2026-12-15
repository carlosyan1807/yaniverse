import { Toggle } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import IntentsExample from './examples/intents.tsx'

const meta = preview.meta({
  component: Toggle,
})

export const Basic = meta.story({ render: BasicExample })
export const Intents = meta.story({ render: IntentsExample })
