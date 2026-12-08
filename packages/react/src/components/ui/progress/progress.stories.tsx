import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect, fireEvent, within } from 'storybook/test'

import { progressRecipe } from '@yaniverse/design/recipes'

import { Progress } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const intentOptions = getKeys(progressRecipe.variants.intent)
const sizeOptions = getKeys(progressRecipe.variants.size)
const roundedOptions = getKeys(progressRecipe.variants.rounded)
// tv 对 string key 混 false key 推导出 "static" | "animate" | "false"（字符串），直通即可
const stripedOptions = getKeys(progressRecipe.variants.striped)

const meta = {
  title: 'Components/Ui/Progress/Linear',
  component: Progress,
  render: (args) => (
    <Progress {...args}>
      <Progress.Track>
        <Progress.Range />
      </Progress.Track>
    </Progress>
  ),
} satisfies Meta<typeof Progress>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  args: { value: 40 },
} satisfies Story

export const Intents = {
  name: '意图',
  render: (args) => (
    <StorySection description="intent 全档（条形语义色）">
      {intentOptions.map((intent) => (
        <Progress key={intent} {...args} intent={intent} value={60}>
          <Progress.Label>{intent}</Progress.Label>
          <Progress.Track>
            <Progress.Range />
          </Progress.Track>
        </Progress>
      ))}
    </StorySection>
  ),
} satisfies Story
export const Sizes = {
  name: '尺寸矩阵',
  render: (args) => (
    <StorySection description="size 全档（轨道高度档）">
      {sizeOptions.map((size) => (
        <Progress key={size} {...args} size={size} value={60}>
          <Progress.Label>{size}</Progress.Label>
          <Progress.Track>
            <Progress.Range />
          </Progress.Track>
        </Progress>
      ))}
    </StorySection>
  ),
} satisfies Story

export const Rounded = {
  name: '圆角矩阵',
  render: (args) => (
    <StorySection description="rounded 全档">
      {roundedOptions.map((rounded) => (
        <Progress key={rounded} {...args} rounded={rounded} value={60}>
          <Progress.Track>
            <Progress.Range />
          </Progress.Track>
        </Progress>
      ))}
    </StorySection>
  ),
} satisfies Story

export const Striped = {
  name: '条纹',
  render: (args) => (
    <StorySection description="striped static / animate / false（布尔 key 由字符串归一）">
      {stripedOptions.map((striped) => (
        <Progress key={String(striped)} {...args} striped={striped} value={60}>
          <Progress.Label>{String(striped)}</Progress.Label>
          <Progress.Track>
            <Progress.Range />
          </Progress.Track>
        </Progress>
      ))}
    </StorySection>
  ),
} satisfies Story

export const Indeterminate = {
  name: '不确定态',
  args: { value: null },
  render: (args) => (
    <StorySection description="value=null 不确定态 × intent">
      {intentOptions.map((intent) => (
        <Progress key={intent} {...args} defaultValue={null} intent={intent}>
          <Progress.Label>{intent}</Progress.Label>
          <Progress.Track>
            <Progress.Range />
          </Progress.Track>
        </Progress>
      ))}
    </StorySection>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // zag progressbarProps 落 Track（connect 实证），意图矩阵 6 实例——全量断言（存量 getByRole 单取误用修正）
    const bars = canvas.getAllByRole('progressbar')
    await expect(bars.length).toBe(intentOptions.length)
    for (const bar of bars) {
      await expect(bar).toHaveAttribute('data-state', 'indeterminate')
    }
  },
} satisfies Story

export const WithValueText = {
  name: '带数值文本',
  render: (args) => (
    <Progress {...args} value={72}>
      <Progress.Label>上传进度</Progress.Label>
      <Progress.ValueText />
      <Progress.Track>
        <Progress.Range />
      </Progress.Track>
    </Progress>
  ),
} satisfies Story

export const WithView = {
  name: '带视图切换',
  render: (args) => (
    <Progress {...args} value={45}>
      <Progress.Label>下载中</Progress.Label>
      <Progress.View state="loading" />
      <Progress.Track>
        <Progress.Range />
      </Progress.Track>
    </Progress>
  ),
} satisfies Story

function OnValueChangeDemo(props: { value?: number | null | undefined }) {
  const [v, setV] = useState(props.value ?? 0)

  return (
    <StorySection description="滑块拖动 → onValueChange 回写（play 断言 aria-valuenow 跟随）">
      <input
        aria-label="进度值"
        max={100}
        min={0}
        type="range"
        value={v}
        onChange={(e) => {
          const next = Number.parseInt(e.currentTarget.value, 10)
          if (!Number.isNaN(next)) setV(next)
        }}
      />
      <Progress
        onValueChange={(details) => {
          if (typeof details.value === 'number') setV(details.value)
        }}
        value={v}>
        <Progress.Track>
          <Progress.Range />
        </Progress.Track>
      </Progress>
    </StorySection>
  )
}

export const OnValueChange = {
  name: '值变化监听',
  args: { value: 0 },
  render: ({ value }) => <OnValueChangeDemo value={value} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const root = canvas.getByRole('progressbar')
    const range = root.querySelector('[data-scope="progress"][data-part="range"]')
    await expect(range).not.toBeNull()

    // 拖动滑块到 80，验证值变化
    const slider = canvas.getByLabelText('进度值') as HTMLInputElement
    fireEvent.change(slider, { target: { value: '80' } })
    await expect(slider.value).toBe('80')

    // onValueChange 改 Progress 后，progress 范围应被更新（aria-valuenow 反映）
    await new Promise((resolve) => setTimeout(resolve, 0))
    await expect(root).toHaveAttribute('aria-valuenow', '80')
  },
} satisfies Story
