import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ComponentType } from 'react'

import * as Icons from '#/components/icons/index.ts'
import { IconStar, Spinner } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'

const meta = {
  component: IconStar,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof IconStar>

export default meta
type Story = StoryObj<typeof meta>

type GalleryIconProps = { className?: string }

// 命名空间静态枚举（新增生成图标自动入列；Object.entries 非动态属性访问，不触发摇树警告）
const gallery = (Object.entries(Icons) as [string, ComponentType<GalleryIconProps>][]).filter(([name]) =>
  name.startsWith('Icon'),
)

export const Default = {
  name: '基础用法',
  render: (args) => <IconStar {...args} />,
} satisfies Story

export const Gallery = {
  name: '图标总览',
  parameters: { layout: 'padded' },
  render: () => (
    <StorySection description="生成组件全集（命名空间自跟进，新增图标自动入列）">
      <div className="grid grid-cols-8 items-start gap-6">
        {gallery.map(([name, Icon]) => (
          <div key={name} className="flex flex-col items-center gap-1">
            <Icon className="size-6" />
            <span className="text-xs text-ink-dim">{name.replace(/^Icon/, '')}</span>
          </div>
        ))}
      </div>
    </StorySection>
  ),
} satisfies Story

export const Loading = {
  name: '加载菊花',
  render: (args) => (
    <StorySection description="Spinner 常驻转（avatar loadingIndicator 同款用法）">
      <Spinner {...args} className="size-6" />
    </StorySection>
  ),
} satisfies Story
