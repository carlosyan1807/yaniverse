import type { Meta, StoryObj } from '@storybook/react-vite'

import { radioGroupRecipe } from '@yaniverse/design/recipes'

import { RadioGroup } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const intentOptions = getKeys(radioGroupRecipe.variants.intent)
const sizeOptions = getKeys(radioGroupRecipe.variants.size)

const meta = {
  component: RadioGroup,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof RadioGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  render: (args) => (
    <RadioGroup {...args} defaultValue="a">
      <RadioGroup.Item value="a">
        <RadioGroup.ItemControl />
        <RadioGroup.ItemText>选项 A</RadioGroup.ItemText>
      </RadioGroup.Item>
      <RadioGroup.Item value="b">
        <RadioGroup.ItemControl />
        <RadioGroup.ItemText>选项 B</RadioGroup.ItemText>
      </RadioGroup.Item>
      <RadioGroup.Item value="c">
        <RadioGroup.ItemControl />
        <RadioGroup.ItemText>选项 C</RadioGroup.ItemText>
      </RadioGroup.Item>
    </RadioGroup>
  ),
} satisfies Story

export const Axes = {
  name: '轴矩阵',
  parameters: { layout: 'padded' },
  render: (args) => (
    <StorySection description="intent × size（label 标注组合；圆点尺寸与文字字号同步）">
      {intentOptions.map((intent) =>
        sizeOptions.map((size) => (
          <RadioGroup key={`${intent}-${size}`} {...args} intent={intent} size={size} defaultValue="a">
            <RadioGroup.Label>
              {intent}/{size}
            </RadioGroup.Label>
            <RadioGroup.Item value="a">
              <RadioGroup.ItemControl />
              <RadioGroup.ItemText>选项一</RadioGroup.ItemText>
            </RadioGroup.Item>
            <RadioGroup.Item value="b">
              <RadioGroup.ItemControl />
              <RadioGroup.ItemText>选项二</RadioGroup.ItemText>
            </RadioGroup.Item>
          </RadioGroup>
        )),
      )}
    </StorySection>
  ),
} satisfies Story

export const Horizontal = {
  name: '水平排布',
  args: { orientation: 'horizontal' as const },
  render: (args) => (
    <RadioGroup {...args} defaultValue="a">
      <RadioGroup.Item value="a">
        <RadioGroup.ItemControl />
        <RadioGroup.ItemText>选项 A</RadioGroup.ItemText>
      </RadioGroup.Item>
      <RadioGroup.Item value="b">
        <RadioGroup.ItemControl />
        <RadioGroup.ItemText>选项 B</RadioGroup.ItemText>
      </RadioGroup.Item>
      <RadioGroup.Item value="c">
        <RadioGroup.ItemControl />
        <RadioGroup.ItemText>选项 C</RadioGroup.ItemText>
      </RadioGroup.Item>
    </RadioGroup>
  ),
} satisfies Story
