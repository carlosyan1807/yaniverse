import { selectRecipe } from '@yaniverse/design/recipes'

import { createListCollection, Select } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'
import { getRecipeArgTypes } from '#/stories/utils.ts'

import AsyncDataExample from './examples/async-data.tsx'
import BasicExample from './examples/basic.tsx'
import ControlledExample from './examples/controlled.tsx'
import EmptyExample from './examples/empty.tsx'
import MultipleExample from './examples/multiple.tsx'
import OptionGroupExample from './examples/option-group.tsx'
import StatesExample from './examples/states.tsx'
import WithFieldExample from './examples/with-field.tsx'
import WithSlotsExample from './examples/with-slots.tsx'

const collection = createListCollection({
  items: [
    { label: 'Apple', value: 'apple' },
    { label: 'Banana', value: 'banana' },
    { label: 'Cherry', value: 'cherry' },
    { label: 'Orange', value: 'orange' },
    { label: 'Grape', value: 'grape' },
  ],
})

const meta = preview.meta({
  component: Select<{ label: string; value: string }>,
  argTypes: getRecipeArgTypes(selectRecipe),
  args: { collection },
})

export const Basic = meta.story({ render: BasicExample })
export const Controlled = meta.story({ render: ControlledExample })
export const States = meta.story({ render: StatesExample })
export const OptionGroup = meta.story({ render: OptionGroupExample })
export const Multiple = meta.story({ render: MultipleExample })
export const AsyncData = meta.story({ render: AsyncDataExample })
export const Empty = meta.story({ render: EmptyExample })
export const WithSlots = meta.story({ render: WithSlotsExample })
export const WithField = meta.story({ render: WithFieldExample })
