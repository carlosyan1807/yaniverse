import { expect, userEvent, within } from 'storybook/test'

import { Checkbox } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import CompositionExample from './examples/composition.tsx'
import DisabledExample from './examples/disabled.tsx'
import GroupExample from './examples/group.tsx'
import IndeterminateExample from './examples/indeterminate.tsx'
import InteractionExample from './examples/interaction.tsx'
import RoundedExample from './examples/rounded.tsx'
import SizesExample from './examples/sizes.tsx'
import WithoutVisibleLabelExample from './examples/without-visible-label.tsx'

const meta = preview.meta({
  component: Checkbox,
})

export const Basic = meta.story({ render: BasicExample })
export const Sizes = meta.story({ render: SizesExample, parameters: { layout: 'padded' } })
export const Rounded = meta.story({ render: RoundedExample, parameters: { layout: 'padded' } })
export const Indeterminate = meta.story({ args: { checked: 'indeterminate' }, render: IndeterminateExample })
export const Disabled = meta.story({ args: { disabled: true, defaultChecked: true }, render: DisabledExample })
export const Group = meta.story({ render: GroupExample })
export const Composition = meta.story({ render: CompositionExample })
export const Interaction = meta.story({
  render: InteractionExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const checkbox = canvas.getByRole('checkbox')
    await expect(checkbox).not.toBeChecked()
    await userEvent.click(checkbox)
    await expect(checkbox).toBeChecked()
  },
})
export const WithoutVisibleLabel = meta.story({
  render: WithoutVisibleLabelExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('checkbox', { name: '全选当前页' })).toBeChecked()
  },
})
