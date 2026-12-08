import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { IconCheck, IconCopy } from '#/components/icons/index.ts'
import { Clipboard } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'

const meta = {
  component: Clipboard,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Clipboard>

export default meta
type Story = StoryObj<typeof meta>

const demoUrl = 'https://yaniverse.dev'

export const Default = {
  name: '基础用法',
  render: (args) => (
    <Clipboard {...args} value={demoUrl}>
      <Clipboard.Label>复制链接</Clipboard.Label>
      <Clipboard.Control>
        <Clipboard.Input />
        <Clipboard.Trigger aria-label="复制">
          <Clipboard.Indicator copied={<IconCheck />}>
            <IconCopy />
          </Clipboard.Indicator>
        </Clipboard.Trigger>
      </Clipboard.Control>
    </Clipboard>
  ),
} satisfies Story

export const Controlled = {
  name: '受控',
  render: (args) => {
    const [value, setValue] = useState(demoUrl)
    return (
      <StorySection description="value + onValueChange 外部持有待复制内容">
        <Clipboard {...args} value={value} onValueChange={(details) => setValue(details.value)}>
          <Clipboard.Label>复制链接</Clipboard.Label>
          <Clipboard.Control>
            <Clipboard.Input />
            <Clipboard.Trigger aria-label="复制">
              <Clipboard.Indicator copied={<IconCheck />}>
                <IconCopy />
              </Clipboard.Indicator>
            </Clipboard.Trigger>
          </Clipboard.Control>
        </Clipboard>
        <output className="text-sm text-ink-dim">当前值：{value}</output>
      </StorySection>
    )
  },
} satisfies Story

export const CopyStatus = {
  name: '复制计数',
  render: (args) => {
    const [count, setCount] = useState(0)
    return (
      <StorySection description="onStatusChange 监听复制动作（ValueText 显示当前值）">
        <Clipboard
          {...args}
          value={demoUrl}
          onStatusChange={(details) => {
            if (details.copied) setCount((c) => c + 1)
          }}>
          <Clipboard.Control>
            <Clipboard.Trigger aria-label="复制">
              <Clipboard.Indicator copied={<IconCheck />}>
                <IconCopy />
              </Clipboard.Indicator>
              <Clipboard.ValueText />
            </Clipboard.Trigger>
          </Clipboard.Control>
        </Clipboard>
        <output className="text-sm text-ink-dim">已复制 {count} 次</output>
      </StorySection>
    )
  },
} satisfies Story

export const ValueText = {
  name: '值文本',
  render: (args) => (
    <StorySection description="ValueText 无输入框形态（纯文本 + 复制键）">
      <Clipboard {...args} value={demoUrl}>
        <Clipboard.Control>
          <Clipboard.ValueText />
          <Clipboard.Trigger aria-label="复制">
            <Clipboard.Indicator copied={<IconCheck />}>
              <IconCopy />
            </Clipboard.Indicator>
          </Clipboard.Trigger>
        </Clipboard.Control>
      </Clipboard>
    </StorySection>
  ),
} satisfies Story
