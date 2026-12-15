import { expect, userEvent, within } from 'storybook/test'

import { Dialog } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import ControlledExample from './examples/controlled.tsx'
import NonModalExample from './examples/non-modal.tsx'

const meta = preview.meta({
  component: Dialog,
})

export const Basic = meta.story({ render: BasicExample })
export const Controlled = meta.story({
  render: ControlledExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByText('打开对话框'))
    const body = within(document.body)
    await expect(await body.findByText('这是对话框内容区域。')).toBeInTheDocument()
  },
})
export const NonModal = meta.story({ render: NonModalExample })
