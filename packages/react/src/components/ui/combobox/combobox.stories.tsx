import { Combobox, createListCollection } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import ControlledExample from './examples/controlled.tsx'
import MultipleExample from './examples/multiple.tsx'
import OptionGroupExample from './examples/option-group.tsx'
import RoundedExample from './examples/rounded.tsx'
import type { Item } from './examples/shared.tsx'
import SizeExample from './examples/size.tsx'
import StatesExample from './examples/states.tsx'
import VariantExample from './examples/variant.tsx'

const meta = preview.meta({
  component: Combobox<Item>,
  // 各故事 render 不消费 args（collection 自建），此处给空集占位以满足 Story 类型
  args: { collection: createListCollection<Item>({ items: [] }) },
})

export const Basic = meta.story({ render: BasicExample })
export const Controlled = meta.story({ render: ControlledExample })
export const States = meta.story({ render: StatesExample })
export const Multiple = meta.story({ render: MultipleExample })
export const OptionGroup = meta.story({ render: OptionGroupExample })
export const Size = meta.story({ render: SizeExample })
export const Rounded = meta.story({ render: RoundedExample })
export const Variant = meta.story({ render: VariantExample })
