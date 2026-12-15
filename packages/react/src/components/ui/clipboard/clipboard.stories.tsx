import { Clipboard } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import ControlledExample from './examples/controlled.tsx'
import CopyStatusExample from './examples/copy-status.tsx'
import ValueTextExample from './examples/value-text.tsx'

const meta = preview.meta({
  component: Clipboard,
})

export const Basic = meta.story({ render: BasicExample })
export const Controlled = meta.story({ render: ControlledExample })
export const CopyStatus = meta.story({ render: CopyStatusExample })
export const ValueText = meta.story({ render: ValueTextExample })
