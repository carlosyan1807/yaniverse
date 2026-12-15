import { NavigationMenu } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import ControlledExample from './examples/controlled.tsx'

const meta = preview.meta({
  component: NavigationMenu,
})

export const Basic = meta.story({ render: BasicExample })
export const Controlled = meta.story({ render: ControlledExample })
