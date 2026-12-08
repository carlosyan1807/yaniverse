import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'

import { chipRecipe } from '@yaniverse/design/recipes'

import { Chip } from '#/components/index.ts'
import { StoryRow, StorySection } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const intentOptions = getKeys(chipRecipe.variants.intent)
const sizeOptions = getKeys(chipRecipe.variants.size)
const variantOptions = getKeys(chipRecipe.variants.variant)

const meta = {
  component: Chip,
  parameters: { layout: 'centered' },
  args: { children: '标签' },
} satisfies Meta<typeof Chip>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
} satisfies Story

export const Closable = {
  name: '可关闭',
  render: (args) => (
    <Chip {...args}>
      <Chip.Label>标签</Chip.Label>
      <Chip.CloseTrigger />
    </Chip>
  ),
} satisfies Story

export const Translations = {
  name: '自定义文案',
  render: (args) => (
    <Chip {...args} translations={{ closeTrigger: '移除标签' }}>
      <Chip.Label>标签</Chip.Label>
      <Chip.CloseTrigger />
    </Chip>
  ),
  play: async ({ canvasElement }) => {
    const closeButton = within(canvasElement).getByRole('button', { name: '移除标签' })
    await expect(closeButton).toBeInTheDocument()
  },
} satisfies Story

export const Variants = {
  name: '变体矩阵',
  parameters: { layout: 'padded' },
  render: (args) => (
    <StorySection description="variant × intent 全矩阵（行 = variant 键序，格内文本 = variant/intent）">
      {variantOptions.map((variant) => (
        <StoryRow key={variant} className="gap-2">
          {intentOptions.map((intent) => (
            <Chip key={intent} {...args} variant={variant} intent={intent}>
              {variant}/{intent}
            </Chip>
          ))}
        </StoryRow>
      ))}
    </StorySection>
  ),
} satisfies Story

export const Sizes = {
  name: '尺寸矩阵',
  render: (args) => (
    <StorySection description="size 全档">
      <StoryRow className="gap-2">
        {sizeOptions.map((size) => (
          <Chip key={size} {...args} size={size}>
            {size}
          </Chip>
        ))}
      </StoryRow>
    </StorySection>
  ),
} satisfies Story
