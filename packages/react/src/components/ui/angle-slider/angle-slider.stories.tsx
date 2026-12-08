import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { AngleSlider } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'

const meta = {
  component: AngleSlider,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof AngleSlider>

export default meta
type Story = StoryObj<typeof meta>

const markers = [0, 45, 90, 135, 180, 225, 270, 315]

export const Default = {
  name: '基础用法',
  render: (args) => (
    <AngleSlider {...args} defaultValue={90}>
      <AngleSlider.Label>旋转角度</AngleSlider.Label>
      <AngleSlider.Control>
        <AngleSlider.MarkerGroup>
          {markers.map((value) => (
            <AngleSlider.Marker key={value} value={value} />
          ))}
        </AngleSlider.MarkerGroup>
        <AngleSlider.Thumb />
      </AngleSlider.Control>
      <AngleSlider.ValueText />
    </AngleSlider>
  ),
} satisfies Story

export const Controlled = {
  name: '受控',
  render: (args) => {
    const [value, setValue] = useState(45)
    return (
      <StorySection description="value + onValueChange 外部持有角度">
        <AngleSlider {...args} value={value} onValueChange={(details) => setValue(details.value)}>
          <AngleSlider.Label>旋转角度</AngleSlider.Label>
          <AngleSlider.Control>
            <AngleSlider.MarkerGroup>
              {markers.map((marker) => (
                <AngleSlider.Marker key={marker} value={marker} />
              ))}
            </AngleSlider.MarkerGroup>
            <AngleSlider.Thumb />
          </AngleSlider.Control>
          <AngleSlider.ValueText />
        </AngleSlider>
        <output className="text-sm text-ink-dim">当前值：{value}°</output>
      </StorySection>
    )
  },
} satisfies Story

export const Step = {
  name: '步进',
  render: (args) => (
    <StorySection description="step=15 离散档（拖拽吸附整 15°，Marker 45° 间隔仍对齐）">
      <AngleSlider {...args} defaultValue={90} step={15}>
        <AngleSlider.Label>旋转角度（15° 步进）</AngleSlider.Label>
        <AngleSlider.Control>
          <AngleSlider.MarkerGroup>
            {markers.map((value) => (
              <AngleSlider.Marker key={value} value={value} />
            ))}
          </AngleSlider.MarkerGroup>
          <AngleSlider.Thumb />
        </AngleSlider.Control>
        <AngleSlider.ValueText />
      </AngleSlider>
    </StorySection>
  ),
} satisfies Story

export const Disabled = {
  name: '禁用态',
  render: (args) => (
    <StorySection description="整机 disabled（HiddenInput 由 Root 内置，随之一并禁用）">
      <AngleSlider {...args} defaultValue={90} disabled>
        <AngleSlider.Label>旋转角度</AngleSlider.Label>
        <AngleSlider.Control>
          <AngleSlider.MarkerGroup>
            {markers.map((value) => (
              <AngleSlider.Marker key={value} value={value} />
            ))}
          </AngleSlider.MarkerGroup>
          <AngleSlider.Thumb />
        </AngleSlider.Control>
        <AngleSlider.ValueText />
      </AngleSlider>
    </StorySection>
  ),
} satisfies Story
