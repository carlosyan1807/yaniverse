import { Tour } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import MultiStepExample from './examples/multi-step.tsx'

const meta = preview.meta({
  component: Tour,
})

export const Basic = meta.story({ render: BasicExample })
export const MultiStep = meta.story({ render: MultiStepExample })
