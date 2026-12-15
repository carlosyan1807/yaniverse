import { Marquee } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import AutoFillExample from './examples/auto-fill.tsx'
import BasicExample from './examples/basic.tsx'
import DirectionExample from './examples/direction.tsx'
import EdgesExample from './examples/edges.tsx'
import LoopsExample from './examples/loops.tsx'
import PauseOnInteractionExample from './examples/pause-on-interaction.tsx'
import SpeedExample from './examples/speed.tsx'

const meta = preview.meta({
  component: Marquee,
})

export const Basic = meta.story({ render: BasicExample })
export const Direction = meta.story({ render: DirectionExample, parameters: { layout: 'padded' } })
export const Speed = meta.story({ render: SpeedExample, parameters: { layout: 'padded' } })
export const AutoFill = meta.story({ render: AutoFillExample })
export const PauseOnInteraction = meta.story({ render: PauseOnInteractionExample })
export const Loops = meta.story({ render: LoopsExample })
export const Edges = meta.story({ render: EdgesExample })
