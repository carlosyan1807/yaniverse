import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'

import { dividerRecipe } from '@yaniverse/design/recipes'

import { Divider } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const variantOptions = getKeys(dividerRecipe.variants.variant)
const positionOptions = getKeys(dividerRecipe.variants.contentPosition)

const meta = {
  component: Divider,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Divider>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  render: (args) => (
    <div className="w-80">
      <p>上方内容</p>
      <Divider {...args} />
      <p>下方内容</p>
    </div>
  ),
} satisfies Story

export const Variants = {
  name: '线型矩阵',
  render: (args) => (
    <StorySection description="variant 线型全档" className="w-80">
      {variantOptions.map((variant) => (
        <Divider key={variant} {...args} variant={variant} />
      ))}
    </StorySection>
  ),
} satisfies Story

export const Vertical = {
  name: '垂直方向',
  render: (args) => (
    <div className="flex h-8 items-center gap-4">
      <span>左</span>
      <Divider {...args} orientation="vertical" />
      <span>中</span>
      <Divider {...args} orientation="vertical" />
      <span>右</span>
    </div>
  ),
} satisfies Story

export const WithContent = {
  name: '中缝文字',
  render: (args) => (
    <StorySection description="contentPosition 左/中/右三档" className="w-80">
      {positionOptions.map((contentPosition) => (
        <Divider key={contentPosition} {...args} contentPosition={contentPosition}>
          {contentPosition}
        </Divider>
      ))}
    </StorySection>
  ),
} satisfies Story

export const AriaSeparator = {
  name: '可访问性',
  render: (args) => <Divider {...args} />,
  play: async ({ canvasElement }) => {
    const separator = within(canvasElement).getByRole('separator')
    await expect(separator).toHaveAttribute('aria-orientation', 'horizontal')
  },
} satisfies Story
