import { Listbox } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import ControlledExample from './examples/controlled.tsx'
import DisabledExample from './examples/disabled.tsx'
import MultipleExample from './examples/multiple.tsx'
import OptionGroupExample from './examples/option-group.tsx'
import RoundedExample from './examples/rounded.tsx'
import type { Item } from './examples/shared.tsx'
import { collection } from './examples/shared.tsx'
import SizeExample from './examples/size.tsx'
import VariantExample from './examples/variant.tsx'

const meta = preview.meta({
  component: Listbox<Item>,
  args: { collection: collection },
})

export const Basic = meta.story({ render: BasicExample })
export const Controlled = meta.story({ render: ControlledExample })
export const Disabled = meta.story({ render: DisabledExample })
export const Multiple = meta.story({ render: MultipleExample })
export const OptionGroup = meta.story({ render: OptionGroupExample })
export const Size = meta.story({ render: SizeExample })
export const Rounded = meta.story({ render: RoundedExample })
export const Variant = meta.story({ render: VariantExample })
