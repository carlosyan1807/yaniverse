import type { Meta, StoryObj } from '@storybook/react-vite'

import { toggleRecipe } from '@yaniverse/design/recipes'

import { Toggle } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const intentOptions = getKeys(toggleRecipe.variants.intent)

const meta = {
  component: Toggle,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Toggle>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  render: (args) => (
    <Toggle {...args} aria-label="加星">
      <Toggle.Indicator>★</Toggle.Indicator>
    </Toggle>
  ),
} satisfies Story

export const Intents = {
  name: '颜色矩阵',
  render: (args) => (
    <StorySection description="intent 全档（toggle 无尺寸轴，颜色即矩阵）">
      {intentOptions.map((intent) => (
        <Toggle key={intent} {...args} intent={intent} aria-label={intent}>
          <Toggle.Indicator>★</Toggle.Indicator>
        </Toggle>
      ))}
    </StorySection>
  ),
} satisfies Story
