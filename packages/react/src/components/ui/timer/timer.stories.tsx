import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { Timer } from '#/components/index.ts'
import { StoryRow, StorySection } from '#/stories/components/index.ts'

const meta = {
  component: Timer,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Timer>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  render: (args) => (
    <Timer {...args} targetMs={10 * 60 * 1000}>
      <Timer.Area>
        <Timer.Item type="minutes" />
        <span>分</span>
        <Timer.Separator>:</Timer.Separator>
        <Timer.Item type="seconds" />
        <span>秒</span>
      </Timer.Area>
      <Timer.Control>
        <StoryRow>
          <Timer.ActionTrigger action="start">开始</Timer.ActionTrigger>
          <Timer.ActionTrigger action="pause">暂停</Timer.ActionTrigger>
          <Timer.ActionTrigger action="resume">继续</Timer.ActionTrigger>
        </StoryRow>
      </Timer.Control>
    </Timer>
  ),
} satisfies Story

export const Countdown = {
  name: '倒计时',
  render: (args) => (
    <StorySection description="countdown + startMs 从 5 分钟倒数">
      <Timer {...args} countdown startMs={5 * 60 * 1000}>
        <Timer.Area>
          <Timer.Item type="minutes" />
          <span>分</span>
          <Timer.Separator>:</Timer.Separator>
          <Timer.Item type="seconds" />
          <span>秒</span>
        </Timer.Area>
        <Timer.Control>
          <StoryRow>
            <Timer.ActionTrigger action="start">开始</Timer.ActionTrigger>
            <Timer.ActionTrigger action="pause">暂停</Timer.ActionTrigger>
            <Timer.ActionTrigger action="reset">重置</Timer.ActionTrigger>
          </StoryRow>
        </Timer.Control>
      </Timer>
    </StorySection>
  ),
} satisfies Story

export const Events = {
  name: '事件',
  render: (args) => {
    const [ticks, setTicks] = useState(0)
    const [done, setDone] = useState(false)
    return (
      <StorySection description="onTick 累计 / onComplete 到点（目标 5 秒，方便验收）">
        <Timer {...args} targetMs={5 * 1000} onTick={() => setTicks((t) => t + 1)} onComplete={() => setDone(true)}>
          <Timer.Area>
            <Timer.Item type="seconds" />
            <span>秒</span>
          </Timer.Area>
          <Timer.Control>
            <StoryRow>
              <Timer.ActionTrigger action="start">开始</Timer.ActionTrigger>
              <Timer.ActionTrigger action="reset">重置</Timer.ActionTrigger>
            </StoryRow>
          </Timer.Control>
        </Timer>
        <output className="text-sm text-ink-dim">
          Ticks：{ticks} {done ? '（已到点）' : ''}
        </output>
      </StorySection>
    )
  },
} satisfies Story
