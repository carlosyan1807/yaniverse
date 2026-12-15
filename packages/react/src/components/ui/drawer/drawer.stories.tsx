import { Drawer } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import PlacementExample from './examples/placement.tsx'
import RoundedExample from './examples/rounded.tsx'
import SizeExample from './examples/size.tsx'

const meta = preview.meta({
  component: Drawer,
})

export const Basic = meta.story({ render: BasicExample })
export const Placement = meta.story({ render: PlacementExample })
export const Size = meta.story({ render: SizeExample })
export const Rounded = meta.story({ render: RoundedExample })
