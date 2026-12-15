import { Card } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import ElevationsExample from './examples/elevations.tsx'
import InteractiveExample from './examples/interactive.tsx'
import MediaExample from './examples/media.tsx'
import VariantsExample from './examples/variants.tsx'

const meta = preview.meta({
  component: Card,
  args: { children: '卡片内容' },
})

export const Basic = meta.story({ render: BasicExample })
export const Elevations = meta.story({ render: ElevationsExample })
export const Variants = meta.story({ render: VariantsExample })
export const Interactive = meta.story({ render: InteractiveExample, args: { interactive: true } })
export const Media = meta.story({ render: MediaExample })
