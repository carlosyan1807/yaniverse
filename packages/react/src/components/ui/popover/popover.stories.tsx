import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect, userEvent, within } from 'storybook/test'

import { Popover } from '#/components/index.ts'
import { StoryRow, StorySection } from '#/stories/components/index.ts'

const meta = {
  component: Popover,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Popover>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  render: (args) => (
    <Popover {...args}>
      <Popover.Trigger>打开浮层</Popover.Trigger>
      <Popover.Content className="w-64">
        <Popover.Title>浮层标题</Popover.Title>
        <p className="text-sm text-ink-dim">浮层正文内容</p>
      </Popover.Content>
    </Popover>
  ),
} satisfies Story

export const Controlled = {
  name: '受控',
  render: (args) => {
    const [open, setOpen] = useState(false)
    return (
      <StorySection description="open + onOpenChange 外部持有开关态">
        <Popover {...args} open={open} onOpenChange={(details) => setOpen(details.open)}>
          <Popover.Trigger>打开浮层</Popover.Trigger>
          <Popover.Content className="w-64">
            <Popover.Title>浮层标题</Popover.Title>
            <p className="text-sm text-ink-dim">浮层正文内容</p>
          </Popover.Content>
        </Popover>
        <output className="text-sm text-ink-dim">当前：{open ? '开' : '关'}</output>
      </StorySection>
    )
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByText('打开浮层'))
    const body = within(document.body)
    await expect(await body.findByText('浮层正文内容')).toBeInTheDocument()
  },
} satisfies Story

export const Placement = {
  name: '位置',
  parameters: { layout: 'padded' },
  render: (args) => (
    <StorySection description="positioning placement 上 / 下（Content 经 Portal 落 body，各跟自家触发器）">
      <StoryRow>
        <StorySection title="上方">
          <Popover {...args} defaultOpen positioning={{ placement: 'top' }}>
            <Popover.Trigger>上方浮层</Popover.Trigger>
            <Popover.Content className="w-64">
              <Popover.Title>浮层标题</Popover.Title>
              <p className="text-sm text-ink-dim">浮层正文内容</p>
            </Popover.Content>
          </Popover>
        </StorySection>
        <StorySection title="下方">
          <Popover {...args} defaultOpen positioning={{ placement: 'bottom' }}>
            <Popover.Trigger>下方浮层</Popover.Trigger>
            <Popover.Content className="w-64">
              <Popover.Title>浮层标题</Popover.Title>
              <p className="text-sm text-ink-dim">浮层正文内容</p>
            </Popover.Content>
          </Popover>
        </StorySection>
      </StoryRow>
    </StorySection>
  ),
} satisfies Story
