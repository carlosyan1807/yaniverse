import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { IconMoon, IconSun } from '#/components/icons/index.ts'
import { Button, Swap } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'

const meta = {
  component: Swap,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Swap>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  render: (args) => (
    <Swap {...args} aria-label="切换主题">
      <Swap.Indicator type="off">
        <IconMoon />
      </Swap.Indicator>
      <Swap.Indicator type="on">
        <IconSun />
      </Swap.Indicator>
    </Swap>
  ),
} satisfies Story

export const InitiallyOn = {
  name: '初始开态',
  render: (args) => (
    <StorySection description="swap 初始即 on（Indicator 经 presence 显隐，非条件渲染）">
      <Swap {...args} swap aria-label="切换主题">
        <Swap.Indicator type="off">
          <IconMoon />
        </Swap.Indicator>
        <Swap.Indicator type="on">
          <IconSun />
        </Swap.Indicator>
      </Swap>
    </StorySection>
  ),
} satisfies Story

/**
 * 机器无内部态、无点击翻转（root 纯展示 span，无 role）——显隐由 `swap` prop 驱动，
 * 切换语义归应用层 state（presence 显隐，非条件渲染）。
 */
export const Controlled = {
  name: '受控',
  render: (args) => {
    const [on, setOn] = useState(false)
    return (
      <StorySection description="swap prop + 应用层 state 持有开关态">
        <Swap {...args} swap={on} aria-label="切换主题">
          <Swap.Indicator type="off">
            <IconMoon />
          </Swap.Indicator>
          <Swap.Indicator type="on">
            <IconSun />
          </Swap.Indicator>
        </Swap>
        <Button variant="subtle" intent="neutral" onClick={() => setOn((v) => !v)}>
          切换（当前{on ? '开' : '关'}）
        </Button>
      </StorySection>
    )
  },
} satisfies Story
