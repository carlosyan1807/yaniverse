import { expect, userEvent, within } from 'storybook/test'

import { Switch } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import DisabledExample from './examples/disabled.tsx'
import InteractionExample from './examples/interaction.tsx'
import SizesExample from './examples/sizes.tsx'
import WithThumbContentExample from './examples/with-thumb-content.tsx'
import WithoutVisibleLabelExample from './examples/without-visible-label.tsx'

const meta = preview.meta({
  component: Switch,
})

export const Basic = meta.story({ render: BasicExample })
export const Sizes = meta.story({ render: SizesExample, parameters: { layout: 'padded' } })
export const WithThumbContent = meta.story({ render: WithThumbContentExample })
export const Disabled = meta.story({ render: DisabledExample, args: { disabled: true, defaultChecked: true } })
export const Interaction = meta.story({
  render: InteractionExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // ark switch 渲染 <input type="checkbox">（无 role="switch"），testing-library 推为 checkbox role
    const switchEl = canvas.getByRole('checkbox')
    await expect(switchEl).not.toBeChecked()
    await userEvent.click(switchEl)
    await expect(switchEl).toBeChecked()
  },
})
export const WithoutVisibleLabel = meta.story({
  render: WithoutVisibleLabelExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('checkbox', { name: '斑马纹' })).toBeChecked()
  },
})
