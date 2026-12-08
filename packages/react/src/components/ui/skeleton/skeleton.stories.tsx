import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'

import { Skeleton } from '#/components/index.ts'
import { StoryRow, StorySection } from '#/stories/components/index.ts'

const meta = {
  component: Skeleton,
  args: { className: 'h-4 w-40' },
} satisfies Meta<typeof Skeleton>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
} satisfies Story

export const Shapes = {
  name: '形态矩阵',
  render: () => (
    <StorySection description="圆形头像位 + 三行文本宽窄">
      <StoryRow className="gap-4">
        <Skeleton className="size-12 rounded-full" />
        <div className="flex flex-col gap-2">
          <Skeleton className="h-4 w-48" />
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-4 w-40" />
        </div>
      </StoryRow>
    </StorySection>
  ),
} satisfies Story

export const CardPlaceholder = {
  name: '卡片占位',
  render: () => (
    <div className="flex w-64 flex-col gap-3 rounded-xl border border-edge p-4">
      <Skeleton className="h-32 w-full rounded-lg" />
      <Skeleton className="h-5 w-3/4" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
    </div>
  ),
} satisfies Story

export const AriaHidden = {
  name: '可访问性兜底',
  play: async ({ canvasElement }) => {
    const skeleton = canvasElement.querySelector('[aria-hidden="true"]')
    await expect(skeleton).not.toBeNull()
  },
} satisfies Story

export const AriaOverride = {
  name: '外部覆盖 aria-hidden',
  args: { 'aria-hidden': false },
  play: async ({ canvasElement }) => {
    const el = canvasElement.querySelector('[aria-hidden]')
    await expect(el).toHaveAttribute('aria-hidden', 'false')
  },
} satisfies Story
