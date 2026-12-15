import { Splitter } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import CollapsibleExample from './examples/collapsible.tsx'
import CustomExample from './examples/custom.tsx'
import PreviewExample from './examples/preview.tsx'
import VariableExample from './examples/variable.tsx'
import VariantExample from './examples/variant.tsx'

const meta = preview.meta({
  component: Splitter,
  args: {
    panels: [{ id: 'a' }, { id: 'b' }],
    defaultSize: [50, 50],
  },
})

export const Basic = meta.story({ render: BasicExample })
export const Variant = meta.story({ render: VariantExample })
export const Collapsible = meta.story({ render: CollapsibleExample })
export const Variable = meta.story({ render: VariableExample })
export const Custom = meta.story({ render: CustomExample })
export const Preview = meta.story({ render: PreviewExample })
