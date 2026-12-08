import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { drawerRecipe } from '@yaniverse/design/recipes'

import type { DrawerProps } from '#/components/index.ts'
import { Drawer, SegmentGroup } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const sizeOptions = getKeys(drawerRecipe.variants.size)
const roundedOptions = getKeys(drawerRecipe.variants.rounded)

const meta = {
  component: Drawer,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Drawer>

export default meta
type Story = StoryObj<typeof meta>

const sides = [
  { value: 'start', label: '左侧' },
  { value: 'end', label: '右侧' },
  { value: 'up', label: '顶部' },
  { value: 'down', label: '底部' },
] as const satisfies { value: NonNullable<DrawerProps['swipeDirection']>; label: string }[]

type Side = (typeof sides)[number]['value']

export const Default = {
  name: '基础用法',
  render: (args) => (
    <Drawer {...args}>
      <Drawer.Trigger className="rounded-md border border-edge px-3 py-1.5">打开抽屉</Drawer.Trigger>
      <Drawer.Content positioner={{ className: 'justify-end' }} className="h-full w-80 gap-2 p-6">
        <Drawer.Title>抽屉标题</Drawer.Title>
        <Drawer.Description>这是抽屉内容区域。</Drawer.Description>
        <Drawer.CloseTrigger>×</Drawer.CloseTrigger>
      </Drawer.Content>
    </Drawer>
  ),
} satisfies Story

export const Placement = {
  name: '位置',
  render: (args) => {
    const [side, setSide] = useState<Side>('start')
    return (
      <StorySection description="">
        <Drawer {...args} swipeDirection={side}>
          <div className="flex items-center gap-1">
            {sides.map((s) => (
              <Drawer.Trigger
                key={s.value}
                onClick={() => setSide(s.value)}
                className="rounded-md border border-edge px-3 py-1.5">
                {s.label}
              </Drawer.Trigger>
            ))}
          </div>
          <Drawer.Content>
            <Drawer.Title>抽屉标题</Drawer.Title>
            <Drawer.Description>这是抽屉内容区域。</Drawer.Description>
            <Drawer.CloseTrigger>×</Drawer.CloseTrigger>
          </Drawer.Content>
        </Drawer>
      </StorySection>
    )
  },
} satisfies Story

export const Size = {
  name: '尺寸',
  render: (args) => {
    const [size, setSize] = useState<(typeof sizeOptions)[number]>('md')
    const [swipeDirection, setSwipeDirection] = useState<DrawerProps['swipeDirection']>('start')
    return (
      <StorySection description="">
        <Drawer {...args} swipeDirection={swipeDirection} size={size}>
          <div>
            <SegmentGroup
              value={swipeDirection}
              onValueChange={(e) =>
                setSwipeDirection((e.value ?? 'start') as NonNullable<DrawerProps['swipeDirection']>)
              }>
              <SegmentGroup.List>
                {sides.map((s) => (
                  <SegmentGroup.Item key={s.value} value={s.value}>
                    <SegmentGroup.ItemText>{s.label}</SegmentGroup.ItemText>
                  </SegmentGroup.Item>
                ))}
              </SegmentGroup.List>
            </SegmentGroup>
          </div>
          <div className="flex items-center gap-1">
            {sizeOptions.map((s) => (
              <Drawer.Trigger key={s} onClick={() => setSize(s)} className="rounded-md border border-edge px-3 py-1.5">
                {s}
              </Drawer.Trigger>
            ))}
          </div>
          <Drawer.Content>
            <Drawer.Title>抽屉标题</Drawer.Title>
            <Drawer.Description>这是抽屉内容区域。</Drawer.Description>
            <Drawer.CloseTrigger>×</Drawer.CloseTrigger>
          </Drawer.Content>
        </Drawer>
      </StorySection>
    )
  },
} satisfies Story

export const Rounded = {
  name: '圆角',
  render: (args) => {
    const [rounded, setRounded] = useState<(typeof roundedOptions)[number]>('md')
    const [swipeDirection, setSwipeDirection] = useState<DrawerProps['swipeDirection']>('start')
    return (
      <StorySection description="">
        <Drawer {...args} swipeDirection={swipeDirection} rounded={rounded}>
          <div>
            <SegmentGroup
              value={swipeDirection}
              onValueChange={(e) =>
                setSwipeDirection((e.value ?? 'start') as NonNullable<DrawerProps['swipeDirection']>)
              }>
              <SegmentGroup.List>
                {sides.map((s) => (
                  <SegmentGroup.Item key={s.value} value={s.value}>
                    <SegmentGroup.ItemText>{s.label}</SegmentGroup.ItemText>
                  </SegmentGroup.Item>
                ))}
              </SegmentGroup.List>
            </SegmentGroup>
          </div>
          <div className="flex items-center gap-1">
            {roundedOptions.map((s) => (
              <Drawer.Trigger
                key={s}
                onClick={() => setRounded(s)}
                className="rounded-md border border-edge px-3 py-1.5">
                {s}
              </Drawer.Trigger>
            ))}
          </div>
          <Drawer.Content>
            <Drawer.Title>抽屉标题</Drawer.Title>
            <Drawer.Description>这是抽屉内容区域。</Drawer.Description>
            <Drawer.CloseTrigger>×</Drawer.CloseTrigger>
          </Drawer.Content>
        </Drawer>
      </StorySection>
    )
  },
} satisfies Story
