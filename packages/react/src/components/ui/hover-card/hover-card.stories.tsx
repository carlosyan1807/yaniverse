import { HoverCard } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import OpenDelayExample from './examples/open-delay.tsx'
import OpenStateExample from './examples/open-state.tsx'

const meta = preview.meta({
  component: HoverCard,
})

export const Basic = meta.story({ render: BasicExample })
export const OpenState = meta.story({ render: OpenStateExample })
export const OpenDelay = meta.story({ render: OpenDelayExample })
