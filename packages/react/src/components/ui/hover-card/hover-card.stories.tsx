import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { HoverCard } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'

const meta = {
  component: HoverCard,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof HoverCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  render: (args) => (
    <HoverCard {...args}>
      <HoverCard.Trigger className="underline">悬停查看</HoverCard.Trigger>
      <HoverCard.Content className="w-56 text-sm">这是悬浮卡片的内容。</HoverCard.Content>
    </HoverCard>
  ),
} satisfies Story

export const OpenState = {
  name: '开关受控',
  render: (args) => {
    const [open, setOpen] = useState(false)
    return (
      <StorySection description="open + onOpenChange 外部持有（悬停机器照常跑，开关被接管）">
        <HoverCard {...args} open={open} onOpenChange={(details) => setOpen(details.open)}>
          <HoverCard.Trigger className="underline">悬停查看</HoverCard.Trigger>
          <HoverCard.Content className="w-56 text-sm">这是悬浮卡片的内容。</HoverCard.Content>
        </HoverCard>
        <output className="text-sm text-ink-dim">当前：{open ? '开' : '关'}</output>
      </StorySection>
    )
  },
} satisfies Story

export const OpenDelay = {
  name: '延迟',
  render: (args) => (
    <StorySection description="openDelay 500ms / closeDelay 300ms（防抖动，手动验收：快划过不弹）">
      <HoverCard {...args} openDelay={500} closeDelay={300} defaultOpen>
        <HoverCard.Trigger className="underline">悬停查看（延迟开）</HoverCard.Trigger>
        <HoverCard.Content className="w-56 text-sm">这是悬浮卡片的内容。</HoverCard.Content>
      </HoverCard>
    </StorySection>
  ),
} satisfies Story
