import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import type { MarqueeRootProps } from '#/components/index.ts'
import { Marquee } from '#/components/index.ts'
import { StoryRow, StorySection } from '#/stories/components/index.ts'

const meta = {
  component: Marquee,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Marquee>

export default meta
type Story = StoryObj<typeof meta>

const items = ['设计系统', '组件库', '无障碍', '主题', '暗色模式', '国际化']

function Demo(props: MarqueeRootProps & { edges?: boolean }) {
  const { children, edges, ...rootProps } = props
  return (
    <Marquee {...rootProps}>
      {children}
      {edges ? <Marquee.Edge side="start" /> : null}
      <Marquee.Viewport>
        <Marquee.Content>
          {items.map((item) => (
            <Marquee.Item key={item}>{item}</Marquee.Item>
          ))}
        </Marquee.Content>
      </Marquee.Viewport>
      {edges ? <Marquee.Edge side="end" /> : null}
    </Marquee>
  )
}

export const Default = {
  name: '基础用法',
  render: (args) => (
    <Marquee {...args} className="w-96">
      <Marquee.Viewport>
        <Marquee.Content>
          {items.map((item) => (
            <Marquee.Item key={item}>{item}</Marquee.Item>
          ))}
        </Marquee.Content>
      </Marquee.Viewport>
    </Marquee>
  ),
} satisfies Story

export const Direction = {
  name: '方向',
  parameters: { layout: 'padded' },
  render: (args) => (
    <StoryRow>
      <StorySection title="反向" description="reverse 反转滚动方向">
        <Demo {...args} reverse className="w-96" />
      </StorySection>
      <StorySection title="竖向" description="side=bottom 纵向滚动（容器给定高度）">
        <Demo {...args} side="bottom" className="h-64" />
      </StorySection>
    </StoryRow>
  ),
} satisfies Story

export const Speed = {
  name: '速度',
  parameters: { layout: 'padded' },
  render: (args) => (
    <StorySection description="speed 每秒像素数：慢 25 / 中 50（缺省）/ 快 100">
      {([25, 50, 100] as const).map((speed) => (
        <Demo key={speed} {...args} speed={speed} className="w-96" />
      ))}
    </StorySection>
  ),
} satisfies Story

export const AutoFill = {
  name: '自动填充',
  render: (args) => (
    <StorySection description="autoFill 按 spacing 复制内容填满视口（窄内容不留白）">
      <Demo {...args} autoFill spacing="2rem" className="w-[28rem]" />
    </StorySection>
  ),
} satisfies Story

export const PauseOnInteraction = {
  name: '悬停暂停',
  render: (args) => (
    <StorySection description="pauseOnInteraction 悬停/聚焦即停（手动验收：指针移入）">
      <Demo {...args} pauseOnInteraction className="w-96" />
    </StorySection>
  ),
} satisfies Story

export const Loops = {
  name: '有限循环',
  render: (args) => {
    const [loops, setLoops] = useState(0)
    const [done, setDone] = useState(0)
    return (
      <StorySection description="loopCount=3 跑满即停（speed 拉满方便验收）">
        <Demo
          {...args}
          loopCount={3}
          speed={200}
          onLoopComplete={() => setLoops((c) => c + 1)}
          onComplete={() => setDone((c) => c + 1)}
          className="w-96"
        />
        <output className="text-sm text-ink-dim">
          已循环 {loops} 次 / 完结 {done} 次
        </output>
      </StorySection>
    )
  },
} satisfies Story

export const Edges = {
  name: '渐隐边缘',
  render: (args) => (
    <StorySection description="Edge 首尾渐隐（样式待 recipe 填充，结构先行）">
      <Demo {...args} edges className="w-96" />
    </StorySection>
  ),
} satisfies Story
