import { expect, userEvent, within } from 'storybook/test'

import { FloatingPanel } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import AnchorPositionExample from './examples/anchor-position.tsx'
import BasicExample from './examples/basic.tsx'
import OpenStateExample from './examples/open-state.tsx'

const meta = preview.meta({
  component: FloatingPanel,
})

export const Basic = meta.story({ render: BasicExample })
export const OpenState = meta.story({
  render: OpenStateExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByText('开关面板'))
    const body = within(document.body)
    await expect(await body.findByText('面板正文：拖拽标题栏移动，八向手柄缩放。')).toBeInTheDocument()
  },
})
export const AnchorPosition = meta.story({ render: AnchorPositionExample })
