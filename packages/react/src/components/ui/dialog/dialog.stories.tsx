import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect, userEvent, within } from 'storybook/test'

import { Dialog } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'

const meta = {
  component: Dialog,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Dialog>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  render: (args) => (
    <Dialog {...args}>
      <Dialog.Trigger className="rounded-md border border-edge px-3 py-1.5">打开对话框</Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Title>对话框标题</Dialog.Title>
        <Dialog.Description>这是对话框内容区域。</Dialog.Description>
        <Dialog.CloseTrigger>×</Dialog.CloseTrigger>
      </Dialog.Content>
    </Dialog>
  ),
} satisfies Story

export const Controlled = {
  name: '受控',
  render: (args) => {
    const [open, setOpen] = useState(false)
    return (
      <StorySection description="open + onOpenChange 外部持有开关态">
        <Dialog {...args} open={open} onOpenChange={(details) => setOpen(details.open)}>
          <Dialog.Trigger className="rounded-md border border-edge px-3 py-1.5">打开对话框</Dialog.Trigger>
          <Dialog.Content>
            <Dialog.Title>对话框标题</Dialog.Title>
            <Dialog.Description>这是对话框内容区域。</Dialog.Description>
            <Dialog.CloseTrigger>×</Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog>
        <output className="text-sm text-ink-dim">当前：{open ? '开' : '关'}</output>
      </StorySection>
    )
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByText('打开对话框'))
    const body = within(document.body)
    await expect(await body.findByText('这是对话框内容区域。')).toBeInTheDocument()
  },
} satisfies Story

export const NonModal = {
  name: '非模态',
  render: (args) => (
    <StorySection description="modal=false 与页面共存（不锁焦点，手动验收：背后可点）">
      <Dialog {...args} modal={false} defaultOpen>
        <Dialog.Trigger className="rounded-md border border-edge px-3 py-1.5">打开对话框</Dialog.Trigger>
        <Dialog.Content>
          <Dialog.Title>对话框标题</Dialog.Title>
          <Dialog.Description>这是对话框内容区域。</Dialog.Description>
          <Dialog.CloseTrigger>×</Dialog.CloseTrigger>
        </Dialog.Content>
      </Dialog>
    </StorySection>
  ),
} satisfies Story
