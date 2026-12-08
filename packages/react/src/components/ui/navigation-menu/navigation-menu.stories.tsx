import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { NavigationMenu } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'

const meta = {
  component: NavigationMenu,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof NavigationMenu>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  render: (args) => (
    // ViewportPositioner 必须待在 Root 内正常流里：zag 用 trigger−root 相对坐标
    // 定位面板，teleport 到 body 会打破参照系（面板飞到屏幕边缘）。
    <NavigationMenu viewportPositioner={{}} {...args}>
      <NavigationMenu.List>
        <NavigationMenu.Item value="products">
          <NavigationMenu.Trigger>产品</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link href="#">概览</NavigationMenu.Link>
            <NavigationMenu.Link href="#">定价</NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu>
  ),
} satisfies Story

export const Controlled = {
  name: '受控',
  render: (args) => {
    const [value, setValue] = useState('products')
    return (
      <StorySection description="value + onValueChange 外部持有展开项（Viewport 动画面板待 recipe 填充）">
        <NavigationMenu {...args} value={value} onValueChange={(details) => setValue(details.value)}>
          <NavigationMenu.List>
            <NavigationMenu.Item value="products">
              <NavigationMenu.Trigger>产品</NavigationMenu.Trigger>
              <NavigationMenu.Content>
                <NavigationMenu.Link href="#">概览</NavigationMenu.Link>
                <NavigationMenu.Link href="#">定价</NavigationMenu.Link>
              </NavigationMenu.Content>
            </NavigationMenu.Item>
            <NavigationMenu.Item value="docs">
              <NavigationMenu.Trigger>文档</NavigationMenu.Trigger>
              <NavigationMenu.Content>
                <NavigationMenu.Link href="#">指南</NavigationMenu.Link>
                <NavigationMenu.Link href="#">接口</NavigationMenu.Link>
              </NavigationMenu.Content>
            </NavigationMenu.Item>
          </NavigationMenu.List>
        </NavigationMenu>
        <output className="text-sm text-ink-dim">当前值：{value || '无'}</output>
      </StorySection>
    )
  },
} satisfies Story
