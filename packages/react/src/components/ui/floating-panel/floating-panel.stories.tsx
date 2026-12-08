import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect, userEvent, within } from 'storybook/test'

import { IconGripVertical, IconMaximize, IconMinimize, IconX } from '#/components/icons/index.ts'
import { FloatingPanel } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'

const meta = {
  component: FloatingPanel,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof FloatingPanel>

export default meta
type Story = StoryObj<typeof meta>

const axes = ['n', 'e', 'w', 's', 'ne', 'se', 'sw', 'nw'] as const

function PanelChrome() {
  return (
    <FloatingPanel.Content>
      <FloatingPanel.DragTrigger>
        <FloatingPanel.Header>
          <FloatingPanel.Title>
            <IconGripVertical />
            浮动面板
          </FloatingPanel.Title>
          <FloatingPanel.Control>
            <FloatingPanel.StageTrigger stage="minimized" aria-label="最小化">
              <IconMinimize />
            </FloatingPanel.StageTrigger>
            <FloatingPanel.StageTrigger stage="maximized" aria-label="最大化">
              <IconMaximize />
            </FloatingPanel.StageTrigger>
            <FloatingPanel.CloseTrigger aria-label="关闭">
              <IconX />
            </FloatingPanel.CloseTrigger>
          </FloatingPanel.Control>
        </FloatingPanel.Header>
      </FloatingPanel.DragTrigger>
      <FloatingPanel.Body>
        <p>面板正文：拖拽标题栏移动，八向手柄缩放。</p>
      </FloatingPanel.Body>
      {axes.map((axis) => (
        <FloatingPanel.ResizeTrigger key={axis} axis={axis} aria-label={`${axis} 向缩放`} />
      ))}
    </FloatingPanel.Content>
  )
}

export const Default = {
  name: '基础用法',
  render: (args) => (
    <FloatingPanel {...args} defaultOpen>
      <FloatingPanel.Trigger>开关面板</FloatingPanel.Trigger>
      <PanelChrome />
    </FloatingPanel>
  ),
} satisfies Story

export const OpenState = {
  name: '开关受控',
  render: (args) => {
    const [open, setOpen] = useState(false)
    return (
      <StorySection description="open + onOpenChange 外部持有开关态">
        <FloatingPanel {...args} open={open} onOpenChange={(details) => setOpen(details.open)}>
          <FloatingPanel.Trigger>开关面板</FloatingPanel.Trigger>
          <PanelChrome />
        </FloatingPanel>
        <output className="text-sm text-ink-dim">当前：{open ? '开' : '关'}</output>
      </StorySection>
    )
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByText('开关面板'))
    const body = within(document.body)
    await expect(await body.findByText('面板正文：拖拽标题栏移动，八向手柄缩放。')).toBeInTheDocument()
  },
} satisfies Story

export const AnchorPosition = {
  name: '锚点位置',
  render: (args) => (
    <StorySection description="getAnchorPosition 按触发器矩形定初始落点（默认位置之外的人工锚定）">
      <FloatingPanel
        {...args}
        defaultOpen
        getAnchorPosition={({ triggerRect }) => {
          if (!triggerRect) return { x: 0, y: 0 }
          return { x: triggerRect.x + triggerRect.width / 2, y: triggerRect.y + triggerRect.height / 2 }
        }}>
        <FloatingPanel.Trigger>开关面板</FloatingPanel.Trigger>
        <PanelChrome />
      </FloatingPanel>
    </StorySection>
  ),
} satisfies Story
