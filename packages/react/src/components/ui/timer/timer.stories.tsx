import { Timer } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import CountdownExample from './examples/countdown.tsx'
import EventsExample from './examples/events.tsx'

const meta = preview.meta({
  component: Timer,
})

export const Basic = meta.story({ render: BasicExample })
export const Countdown = meta.story({ render: CountdownExample })
export const Events = meta.story({ render: EventsExample })
