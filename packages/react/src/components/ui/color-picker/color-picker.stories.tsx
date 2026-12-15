import { ColorPicker } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import ControlledExample from './examples/controlled.tsx'
import InlineExample from './examples/inline.tsx'
import SwatchesExample from './examples/swatches.tsx'

const meta = preview.meta({
  component: ColorPicker,
})

export const Basic = meta.story({ render: BasicExample })
export const Controlled = meta.story({ render: ControlledExample })
export const Swatches = meta.story({ render: SwatchesExample })
export const Inline = meta.story({ render: InlineExample })
