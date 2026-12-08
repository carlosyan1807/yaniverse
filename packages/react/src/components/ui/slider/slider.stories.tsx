import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { sliderRecipe } from '@yaniverse/design/recipes'

import { Slider } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const intentOptions = getKeys(sliderRecipe.variants.intent)

const meta = {
  component: Slider,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Slider>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  render: (args) => (
    <Slider {...args} defaultValue={[40]} className="w-64">
      <Slider.Label>音量</Slider.Label>
      <Slider.Control>
        <Slider.Track>
          <Slider.Range />
          <Slider.Thumb index={0} />
        </Slider.Track>
      </Slider.Control>
      <Slider.ValueText />
    </Slider>
  ),
} satisfies Story

export const Intents = {
  name: '颜色矩阵',
  parameters: { layout: 'padded' },
  render: (args) => (
    <StorySection description="intent 全档（Thumb 级 HiddenInput 内置，随行）">
      {intentOptions.map((intent) => (
        <Slider key={intent} {...args} intent={intent} defaultValue={[40]} className="w-64">
          <Slider.Control>
            <Slider.Track>
              <Slider.Range />
              <Slider.Thumb index={0} />
            </Slider.Track>
          </Slider.Control>
        </Slider>
      ))}
    </StorySection>
  ),
} satisfies Story

export const Range = {
  name: '双拇指',
  render: (args) => (
    <StorySection description="双 Thumb 区间（minStepsBetweenThumbs 防重叠，此处 5 步）">
      <Slider {...args} defaultValue={[30, 60]} minStepsBetweenThumbs={5} className="w-64">
        <Slider.Label>价格区间</Slider.Label>
        <Slider.Control>
          <Slider.Track>
            <Slider.Range />
            <Slider.Thumb index={0} aria-label="最低价" />
            <Slider.Thumb index={1} aria-label="最高价" />
          </Slider.Track>
        </Slider.Control>
        <Slider.ValueText />
      </Slider>
    </StorySection>
  ),
} satisfies Story

export const Marks = {
  name: '刻度',
  render: (args) => (
    <StorySection description="MarkerGroup 0/25/50/75/100 刻度">
      <Slider {...args} defaultValue={[50]} className="w-64">
        <Slider.Label>音量</Slider.Label>
        <Slider.Control>
          <Slider.Track>
            <Slider.Range />
            <Slider.Thumb index={0} />
          </Slider.Track>
        </Slider.Control>
        <Slider.MarkerGroup>
          {[0, 25, 50, 75, 100].map((value) => (
            <Slider.Marker key={value} value={value}>
              {value}
            </Slider.Marker>
          ))}
        </Slider.MarkerGroup>
      </Slider>
    </StorySection>
  ),
} satisfies Story

export const Controlled = {
  name: '受控',
  render: (args) => {
    const [value, setValue] = useState([40])
    return (
      <StorySection description="value + onValueChange 数组持有">
        <Slider {...args} value={value} onValueChange={(details) => setValue(details.value)} className="w-64">
          <Slider.Label>音量</Slider.Label>
          <Slider.Control>
            <Slider.Track>
              <Slider.Range />
              <Slider.Thumb index={0} />
            </Slider.Track>
          </Slider.Control>
          <Slider.ValueText />
        </Slider>
        <output className="text-sm text-ink-dim">当前值：{value.join('、')}</output>
      </StorySection>
    )
  },
} satisfies Story

export const Vertical = {
  name: '竖向',
  render: (args) => (
    <StorySection description="orientation=vertical（轨道需定高，此处 h-64）">
      <Slider {...args} orientation="vertical" defaultValue={[40]} className="h-64">
        <Slider.Label>音量</Slider.Label>
        <Slider.Control>
          <Slider.Track>
            <Slider.Range />
            <Slider.Thumb index={0} />
          </Slider.Track>
        </Slider.Control>
        <Slider.ValueText />
      </Slider>
    </StorySection>
  ),
} satisfies Story
