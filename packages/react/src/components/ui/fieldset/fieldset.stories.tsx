import { Fieldset } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import PartsExample from './examples/parts.tsx'

const meta = preview.meta({
  component: Fieldset,
  parameters: { layout: 'centered' },
})

export const Basic = meta.story({ render: BasicExample })
export const Parts = meta.story({ render: PartsExample })
