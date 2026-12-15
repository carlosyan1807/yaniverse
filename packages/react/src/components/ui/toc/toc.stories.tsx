import { Toc } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import { basicItems } from './examples/items.ts'
import NestedExample from './examples/nested.tsx'
import PlacementExample from './examples/placement.tsx'

const meta = preview.meta({
  component: Toc,
  args: {
    items: basicItems,
  },
})

export const Basic = meta.story({ render: BasicExample, parameters: { layout: 'padded' } })
export const Nested = meta.story({ render: NestedExample, parameters: { layout: 'padded' } })
export const Placement = meta.story({ render: PlacementExample, parameters: { layout: 'padded' } })
