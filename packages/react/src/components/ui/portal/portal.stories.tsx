import { expect, within } from 'storybook/test'

import { Portal } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import InlineExample from './examples/inline.tsx'

const meta = preview.meta({
  component: Portal,
})

export const Basic = meta.story({
  render: BasicExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // 缺省即包：内容不在 canvas 内
    await expect(canvas.queryByText('传送门内容（body 上）')).toBeNull()
    const body = within(canvasElement.ownerDocument.body)
    await expect(await body.findByText('传送门内容（body 上）')).toBeInTheDocument()
  },
})
export const Inline = meta.story({
  render: InlineExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('就地内容（canvas 内）')).toBeInTheDocument()
  },
})
