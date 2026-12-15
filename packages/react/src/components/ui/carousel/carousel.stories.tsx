import { Carousel } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import AutoplayExample from './examples/autoplay.tsx'
import BasicExample from './examples/basic.tsx'
import ControlledExample from './examples/controlled.tsx'
import { slides } from './examples/shared.ts'
import VerticalExample from './examples/vertical.tsx'

const meta = preview.meta({
  component: Carousel,
  args: { slideCount: slides.length },
})

export const Basic = meta.story({ render: BasicExample })
export const Controlled = meta.story({ render: ControlledExample })
export const Autoplay = meta.story({ render: AutoplayExample })
export const Vertical = meta.story({ render: VerticalExample })
