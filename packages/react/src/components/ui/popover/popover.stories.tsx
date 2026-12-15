import { expect, userEvent, within } from 'storybook/test'

import { Popover } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import ControlledExample from './examples/controlled.tsx'
import PlacementExample from './examples/placement.tsx'

const meta = preview.meta({
  component: Popover,
})

export const Basic = meta.story({ render: BasicExample })
export const Controlled = meta.story({
  render: ControlledExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByText('打开浮层'))
    const body = within(document.body)
    await expect(await body.findByText('浮层正文内容')).toBeInTheDocument()
  },
})
export const Placement = meta.story({ render: PlacementExample, parameters: { layout: 'padded' } })
