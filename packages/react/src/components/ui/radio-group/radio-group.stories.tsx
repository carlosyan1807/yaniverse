import { RadioGroup } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import AxesExample from './examples/axes.tsx'
import BasicExample from './examples/basic.tsx'
import HorizontalExample from './examples/horizontal.tsx'

const meta = preview.meta({
  component: RadioGroup,
})

export const Basic = meta.story({ render: BasicExample })
export const Axes = meta.story({ render: AxesExample, parameters: { layout: 'padded' } })
export const Horizontal = meta.story({
  render: HorizontalExample,
  args: { orientation: 'horizontal' as const },
})
