import { InputGroup } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import CombinationsExample from './examples/combinations.tsx'
import RoundedExample from './examples/rounded.tsx'
import SizesExample from './examples/sizes.tsx'
import StatesExample from './examples/states.tsx'
import VariantsExample from './examples/variants.tsx'

const meta = preview.meta({
  component: InputGroup,
})

export const Basic = meta.story({ render: BasicExample })
export const Variants = meta.story({ render: VariantsExample })
export const States = meta.story({ render: StatesExample })
export const Sizes = meta.story({ render: SizesExample })
export const Rounded = meta.story({ render: RoundedExample })
export const Combinations = meta.story({ render: CombinationsExample })
