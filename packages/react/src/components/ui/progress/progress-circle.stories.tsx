import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'

import { progressRecipe } from '@yaniverse/design/recipes'

import { Progress } from '#/components/index.ts'
import { StoryRow, StorySection } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const intentOptions = getKeys(progressRecipe.variants.intent)
const sizeOptions = getKeys(progressRecipe.variants.size)

const meta = {
  title: 'Components/Ui/Progress/Circular',
  component: Progress,
  render: (args) => (
    <Progress {...args}>
      <Progress.CircleContainer>
        <Progress.Circle>
          <Progress.CircleTrack />
          <Progress.CircleRange />
        </Progress.Circle>
        <Progress.ValueText />
      </Progress.CircleContainer>
    </Progress>
  ),
} satisfies Meta<typeof Progress>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  args: { value: 42 },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // zag 把 progressbarProps 铺在 Track/Circle 主件上（connect 实证），role 元素即 circle 自身——经画布域断言
    const circles = canvasElement.querySelectorAll('[data-scope="progress"][data-part="circle"]')
    await expect(circles.length).toBe(1)
    await expect(canvas.queryByText('42%')).not.toBeNull()
  },
} satisfies Story

export const Sizes = {
  name: '尺寸矩阵',
  render: (args) => (
    <StorySection description="size 全档（环直径档，行内底对齐）">
      <StoryRow className="items-end">
        {sizeOptions.map((size) => (
          <Progress key={size} {...args} size={size} value={60}>
            <Progress.CircleContainer>
              <Progress.Circle>
                <Progress.CircleTrack />
                <Progress.CircleRange />
              </Progress.Circle>
              <Progress.ValueText />
            </Progress.CircleContainer>
          </Progress>
        ))}
      </StoryRow>
    </StorySection>
  ),
  play: async ({ canvasElement }) => {
    const circles = canvasElement.querySelectorAll('[data-scope="progress"][data-part="circle"]')
    await expect(circles.length).toBe(sizeOptions.length)
  },
} satisfies Story

export const Intents = {
  name: '意图',
  render: (args) => (
    <StorySection description="intent 全档（环形语义色）">
      <StoryRow className="items-end">
        {intentOptions.map((intent) => (
          <Progress key={intent} {...args} intent={intent} value={60}>
            <Progress.CircleContainer>
              <Progress.Circle>
                <Progress.CircleTrack />
                <Progress.CircleRange />
              </Progress.Circle>
              <Progress.ValueText />
            </Progress.CircleContainer>
          </Progress>
        ))}
      </StoryRow>
    </StorySection>
  ),
  play: async ({ canvasElement }) => {
    const ranges = canvasElement.querySelectorAll('[data-scope="progress"][data-part="circle-range"]')
    await expect(ranges.length).toBe(intentOptions.length)
  },
} satisfies Story

export const MinMax = {
  name: '上下限',
  args: { max: 30, min: 10, value: 20 },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const root = canvas.getByRole('progressbar')
    await expect(root).toHaveAttribute('aria-valuemin', '10')
    await expect(root).toHaveAttribute('aria-valuemax', '30')
    await expect(root).toHaveAttribute('aria-valuenow', '20')
  },
} satisfies Story

export const Indeterminate = {
  name: '不确定态',
  args: { value: null },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const root = canvas.getByRole('progressbar')
    await expect(root).toHaveAttribute('data-state', 'indeterminate')
    const range = root.querySelector('[data-scope="progress"][data-part="circle-range"]')
    await expect(range).not.toBeNull()
  },
} satisfies Story

export const WithLabel = {
  name: '带标签',
  render: (args) => (
    <Progress {...args} value={72}>
      <Progress.Label>上传进度</Progress.Label>
      <Progress.CircleContainer>
        <Progress.Circle>
          <Progress.CircleTrack />
          <Progress.CircleRange />
        </Progress.Circle>
        <Progress.ValueText />
      </Progress.CircleContainer>
    </Progress>
  ),
} satisfies Story
