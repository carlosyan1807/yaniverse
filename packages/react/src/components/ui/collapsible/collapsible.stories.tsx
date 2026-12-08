import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { Collapsible } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'

const meta = {
  component: Collapsible,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Collapsible>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  render: (args) => (
    <Collapsible {...args} className="w-72">
      <Collapsible.Trigger className="font-medium">展开/收起</Collapsible.Trigger>
      <Collapsible.Content className="px-1 pt-2 text-sm text-ink-dim">这里是折叠的正文内容。</Collapsible.Content>
    </Collapsible>
  ),
} satisfies Story

export const Controlled = {
  name: '受控',
  render: (args) => {
    const [open, setOpen] = useState(false)
    return (
      <StorySection description="open + onOpenChange 外部持有开合态">
        <Collapsible {...args} open={open} onOpenChange={(details) => setOpen(details.open)} className="w-72">
          <Collapsible.Trigger className="font-medium">展开/收起</Collapsible.Trigger>
          <Collapsible.Content className="px-1 pt-2 text-sm text-ink-dim">这里是折叠的正文内容。</Collapsible.Content>
        </Collapsible>
        <output className="text-sm text-ink-dim">当前：{open ? '开' : '合'}</output>
      </StorySection>
    )
  },
} satisfies Story

export const Disabled = {
  name: '禁用态',
  render: (args) => (
    <StorySection description="整机 disabled（触发器不可点，内容保持收起）">
      <Collapsible {...args} disabled className="w-72">
        <Collapsible.Trigger className="font-medium">展开/收起</Collapsible.Trigger>
        <Collapsible.Content className="px-1 pt-2 text-sm text-ink-dim">这里是折叠的正文内容。</Collapsible.Content>
      </Collapsible>
    </StorySection>
  ),
} satisfies Story
