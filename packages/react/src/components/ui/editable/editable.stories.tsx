import { Editable } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import ControlledExample from './examples/controlled.tsx'
import StatesExample from './examples/states.tsx'
import TextareaExample from './examples/textarea.tsx'

const meta = preview.meta({
  component: Editable,
})

export const Basic = meta.story({ render: BasicExample })
export const Controlled = meta.story({ render: ControlledExample })
export const Textarea = meta.story({ render: TextareaExample })
export const States = meta.story({ render: StatesExample })
