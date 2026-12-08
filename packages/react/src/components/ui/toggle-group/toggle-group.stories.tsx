import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { ToggleGroup } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'

const meta = {
  component: ToggleGroup,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof ToggleGroup>

export default meta
type Story = StoryObj<typeof meta>

const alignItems = [
  { value: 'left', label: '左对齐' },
  { value: 'center', label: '居中' },
  { value: 'right', label: '右对齐' },
]

const styleItems = [
  { value: 'bold', label: '加粗' },
  { value: 'italic', label: '斜体' },
  { value: 'underline', label: '下划线' },
]

export const Default = {
  name: '基础用法',
  render: (args) => (
    <ToggleGroup {...args} defaultValue={['left']}>
      {alignItems.map((item) => (
        <ToggleGroup.Item key={item.value} value={item.value} aria-label={item.label}>
          {item.label}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup>
  ),
} satisfies Story

export const Controlled = {
  name: '受控',
  render: (args) => {
    const [value, setValue] = useState<string[]>(['left'])
    return (
      <StorySection description="value + onValueChange 外部持有选中态">
        <ToggleGroup {...args} value={value} onValueChange={(details) => setValue(details.value)}>
          {alignItems.map((item) => (
            <ToggleGroup.Item key={item.value} value={item.value} aria-label={item.label}>
              {item.label}
            </ToggleGroup.Item>
          ))}
        </ToggleGroup>
        <output className="text-sm text-ink-dim">当前值：{value.join('、') || '无'}</output>
      </StorySection>
    )
  },
} satisfies Story

export const Multiple = {
  name: '多选',
  render: (args) => (
    <StorySection description="multiple 允许多个值（deselectable 在多选下忽略）">
      <ToggleGroup {...args} defaultValue={['bold']} multiple>
        {styleItems.map((item) => (
          <ToggleGroup.Item key={item.value} value={item.value} aria-label={item.label}>
            {item.label}
          </ToggleGroup.Item>
        ))}
      </ToggleGroup>
    </StorySection>
  ),
} satisfies Story

export const Disabled = {
  name: '禁用态',
  render: (args) => (
    <StorySection description="整组禁用 / 单项禁用">
      <ToggleGroup {...args} defaultValue={['left']} disabled>
        {alignItems.map((item) => (
          <ToggleGroup.Item key={item.value} value={item.value} aria-label={item.label}>
            {item.label}
          </ToggleGroup.Item>
        ))}
      </ToggleGroup>
      <ToggleGroup {...args} defaultValue={['left']}>
        {alignItems.map((item, i) => (
          <ToggleGroup.Item key={item.value} value={item.value} aria-label={item.label} disabled={i === 1}>
            {item.label}
          </ToggleGroup.Item>
        ))}
      </ToggleGroup>
    </StorySection>
  ),
} satisfies Story
