import { NumberInput } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import ConstraintsExample from './examples/constraints.tsx'
import ControlledExample from './examples/controlled.tsx'
import FormatExample from './examples/format.tsx'
import RoundedExample from './examples/rounded.tsx'
import SizesExample from './examples/sizes.tsx'
import StatesExample from './examples/states.tsx'
import VariantsExample from './examples/variants.tsx'

const meta = preview.meta({
  component: NumberInput,
  args: { defaultValue: '5' },
})

export const Basic = meta.story({ render: BasicExample })
export const Variants = meta.story({ render: VariantsExample })
export const Sizes = meta.story({ render: SizesExample })
export const Rounded = meta.story({ render: RoundedExample })
export const States = meta.story({ render: StatesExample })
export const Controlled = meta.story({ render: ControlledExample })
export const Constraints = meta.story({ render: ConstraintsExample })
export const Format = meta.story({ render: FormatExample })
