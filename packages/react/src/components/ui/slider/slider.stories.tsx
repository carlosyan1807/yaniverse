import { Slider } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import ControlledExample from './examples/controlled.tsx'
import IntentsExample from './examples/intents.tsx'
import MarksExample from './examples/marks.tsx'
import RangeExample from './examples/range.tsx'
import VerticalExample from './examples/vertical.tsx'

const meta = preview.meta({
  component: Slider,
})

export const Basic = meta.story({ render: BasicExample })
export const Intents = meta.story({ render: IntentsExample, parameters: { layout: 'padded' } })
export const Range = meta.story({ render: RangeExample })
export const Marks = meta.story({ render: MarksExample })
export const Controlled = meta.story({ render: ControlledExample })
export const Vertical = meta.story({ render: VerticalExample })
