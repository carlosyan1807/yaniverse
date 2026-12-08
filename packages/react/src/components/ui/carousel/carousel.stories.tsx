import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { Carousel } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'

const slides = ['#ef4444', '#3b82f6', '#22c55e']

const meta = {
  component: Carousel,
  parameters: { layout: 'centered' },
  args: { slideCount: slides.length },
} satisfies Meta<typeof Carousel>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  render: (args) => (
    <Carousel {...args} className="w-72">
      <Carousel.ItemGroup>
        {slides.map((color, index) => (
          <Carousel.Item key={color} index={index}>
            <div className="h-40 w-full rounded-md" style={{ backgroundColor: color }} />
          </Carousel.Item>
        ))}
      </Carousel.ItemGroup>
      <Carousel.Control>
        <Carousel.PrevTrigger>‹</Carousel.PrevTrigger>
        <Carousel.IndicatorGroup>
          {slides.map((color, index) => (
            <Carousel.Indicator key={color} index={index} />
          ))}
        </Carousel.IndicatorGroup>
        <Carousel.NextTrigger>›</Carousel.NextTrigger>
      </Carousel.Control>
    </Carousel>
  ),
} satisfies Story

export const Controlled = {
  name: '受控',
  render: (args) => {
    const [page, setPage] = useState(0)
    return (
      <StorySection description="page + onPageChange 外部持有页码（ProgressText 同源）">
        <Carousel {...args} page={page} onPageChange={(details) => setPage(details.page)} className="w-72">
          <Carousel.ItemGroup>
            {slides.map((color, index) => (
              <Carousel.Item key={color} index={index}>
                <div className="h-40 w-full rounded-md" style={{ backgroundColor: color }} />
              </Carousel.Item>
            ))}
          </Carousel.ItemGroup>
          <Carousel.Control>
            <Carousel.PrevTrigger>‹</Carousel.PrevTrigger>
            <Carousel.ProgressText />
            <Carousel.NextTrigger>›</Carousel.NextTrigger>
          </Carousel.Control>
        </Carousel>
        <output className="text-sm text-ink-dim">当前第 {page + 1} 页</output>
      </StorySection>
    )
  },
} satisfies Story

export const Autoplay = {
  name: '自动播放',
  render: (args) => (
    <StorySection description="autoplay + loop 无限轮播（AutoplayTrigger 手动启停）">
      <Carousel {...args} autoplay loop className="w-72">
        <Carousel.ItemGroup>
          {slides.map((color, index) => (
            <Carousel.Item key={color} index={index}>
              <div className="h-40 w-full rounded-md" style={{ backgroundColor: color }} />
            </Carousel.Item>
          ))}
        </Carousel.ItemGroup>
        <Carousel.Control>
          <Carousel.PrevTrigger>‹</Carousel.PrevTrigger>
          <Carousel.AutoplayTrigger aria-label="自动播放开关">
            <Carousel.AutoplayIndicator fallback="播放">暂停</Carousel.AutoplayIndicator>
          </Carousel.AutoplayTrigger>
          <Carousel.NextTrigger>›</Carousel.NextTrigger>
        </Carousel.Control>
      </Carousel>
    </StorySection>
  ),
} satisfies Story

export const Vertical = {
  name: '竖向',
  render: (args) => (
    <StorySection description="orientation=vertical 纵向滚动">
      <Carousel {...args} orientation="vertical" className="w-72">
        <Carousel.ItemGroup>
          {slides.map((color, index) => (
            <Carousel.Item key={color} index={index}>
              <div className="h-40 w-full rounded-md" style={{ backgroundColor: color }} />
            </Carousel.Item>
          ))}
        </Carousel.ItemGroup>
        <Carousel.Control>
          <Carousel.PrevTrigger>‹</Carousel.PrevTrigger>
          <Carousel.IndicatorGroup>
            {slides.map((color, index) => (
              <Carousel.Indicator key={color} index={index} />
            ))}
          </Carousel.IndicatorGroup>
          <Carousel.NextTrigger>›</Carousel.NextTrigger>
        </Carousel.Control>
      </Carousel>
    </StorySection>
  ),
} satisfies Story
