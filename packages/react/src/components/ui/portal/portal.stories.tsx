import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'

import { Portal } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'

const meta = {
  component: Portal,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Portal>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  render: () => (
    <div>
      <span>锚点（canvas 内）</span>
      <Portal>
        <span>传送门内容（body 上）</span>
      </Portal>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // 缺省即包：内容不在 canvas 内
    await expect(canvas.queryByText('传送门内容（body 上）')).toBeNull()
    const body = within(canvasElement.ownerDocument.body)
    await expect(await body.findByText('传送门内容（body 上）')).toBeInTheDocument()
  },
} satisfies Story

export const Inline = {
  name: '就地渲染',
  render: () => (
    <StorySection description="portal={false} 关传送，就地渲染（弹层家族逃生口）">
      <div>
        <span>锚点（canvas 内）</span>
        <Portal portal={false}>
          <span>就地内容（canvas 内）</span>
        </Portal>
      </div>
    </StorySection>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('就地内容（canvas 内）')).toBeInTheDocument()
  },
} satisfies Story
