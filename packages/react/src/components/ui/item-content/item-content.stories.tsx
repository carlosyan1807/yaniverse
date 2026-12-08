import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'

import { IconCopy } from '#/components/icons/index.ts'
import { ItemContent, Kbd } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'

const meta = {
  component: ItemContent,
  parameters: { layout: 'centered' },
  args: { children: '复制选中内容', description: '将当前选择写入剪贴板' },
  render: (args) => (
    <div className="w-72 rounded-md border border-edge p-1">
      <ItemContent {...args} />
    </div>
  ),
} satisfies Meta<typeof ItemContent>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
} satisfies Story

export const WithParts = {
  name: '槽位组合',
  render: (args) => (
    <div className="w-72 rounded-md border border-edge p-1">
      <ItemContent {...args} leading={<IconCopy />} trailing={<Kbd.Group keyValues={['mod', 'c']} />} />
    </div>
  ),
} satisfies Story

export const WithGutters = {
  name: '边道组合',
  render: (args) => (
    <div className="w-72 rounded-md border border-edge p-1">
      <ItemContent
        {...args}
        before={<IconCopy />}
        leading={<IconCopy />}
        trailing={<Kbd.Group keyValues={['mod', 'c']} />}
        after={<IconCopy />}
      />
    </div>
  ),
} satisfies Story

export const TitleOnly = {
  name: '仅标题',
  args: { description: undefined },
} satisfies Story

export const Sizes = {
  name: '尺寸矩阵',
  render: (args) => (
    <StorySection description="inherit 跟随宿主字号 / sm/md/lg（宿主框为 demo 容器，非组件）">
      {/* inherit 行包一层 text-sm：验证跟随宿主字号（与 sm 行同貌） */}
      <div className="rounded-md border border-edge p-1 text-sm">
        <ItemContent {...args} size="inherit" />
      </div>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <div key={size} className="rounded-md border border-edge p-1">
          <ItemContent {...args} size={size} />
        </div>
      ))}
    </StorySection>
  ),
} satisfies Story

export const PartFallback = {
  name: '缺槽不渲染',
  args: { description: undefined },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-item-content-before]')).toBeNull()
    await expect(canvasElement.querySelector('[data-item-content-leading]')).toBeNull()
    await expect(canvasElement.querySelector('[data-item-content-trailing]')).toBeNull()
    await expect(canvasElement.querySelector('[data-item-content-after]')).toBeNull()
    await expect(canvasElement.querySelector('[data-item-content-content]')).not.toBeNull()
    // description 渲染为 p（描述文本语义）
    await expect(canvasElement.querySelector('p[data-item-content-description]')).toBeNull()
  },
} satisfies Story
