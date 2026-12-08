import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { IconCheck } from '#/components/icons/index.ts'
import { ColorPicker, parseColor } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'

const meta = {
  component: ColorPicker,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof ColorPicker>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  render: (args) => (
    <ColorPicker defaultValue={parseColor('#3b82f6')} {...args}>
      <ColorPicker.Control>
        <ColorPicker.Trigger>
          <ColorPicker.ValueSwatch />
        </ColorPicker.Trigger>
      </ColorPicker.Control>
      <ColorPicker.Content>
        <ColorPicker.Area>
          <ColorPicker.AreaBackground />
          <ColorPicker.AreaThumb />
        </ColorPicker.Area>
      </ColorPicker.Content>
    </ColorPicker>
  ),
} satisfies Story

export const Controlled = {
  name: '受控',
  render: (args) => {
    const [value, setValue] = useState(() => parseColor('#3b82f6'))
    return (
      <StorySection description="value + onValueChange 外部持有颜色（hex 输出）">
        <ColorPicker {...args} value={value} onValueChange={(details) => setValue(details.value)}>
          <ColorPicker.Label>主题色</ColorPicker.Label>
          <ColorPicker.Control>
            <ColorPicker.ChannelInput channel="hex" />
            <ColorPicker.Trigger>
              <ColorPicker.ValueSwatch />
            </ColorPicker.Trigger>
          </ColorPicker.Control>
          <ColorPicker.Content>
            <ColorPicker.Area>
              <ColorPicker.AreaBackground />
              <ColorPicker.AreaThumb />
            </ColorPicker.Area>
          </ColorPicker.Content>
        </ColorPicker>
        <output className="text-sm text-ink-dim">当前值：{value.toString('hex')}</output>
      </StorySection>
    )
  },
} satisfies Story

const swatches = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#8b5cf6']

export const Swatches = {
  name: '预设色',
  render: (args) => (
    <StorySection description="SwatchGroup 预设点选（inline 常驻，无需开弹层）">
      <ColorPicker {...args} inline defaultValue={parseColor('#3b82f6')}>
        <ColorPicker.SwatchGroup>
          {swatches.map((color) => (
            <ColorPicker.SwatchTrigger key={color} value={color} aria-label={color}>
              <ColorPicker.Swatch value={color}>
                <ColorPicker.SwatchIndicator>
                  <IconCheck />
                </ColorPicker.SwatchIndicator>
              </ColorPicker.Swatch>
            </ColorPicker.SwatchTrigger>
          ))}
        </ColorPicker.SwatchGroup>
      </ColorPicker>
    </StorySection>
  ),
} satisfies Story

export const Inline = {
  name: '内联面板',
  render: (args) => (
    <StorySection description="inline 渲染色域（无触发器弹层，适合设置页常驻）">
      <ColorPicker {...args} inline defaultValue={parseColor('#3b82f6')}>
        <ColorPicker.Area>
          <ColorPicker.AreaBackground />
          <ColorPicker.AreaThumb />
        </ColorPicker.Area>
      </ColorPicker>
    </StorySection>
  ),
} satisfies Story
