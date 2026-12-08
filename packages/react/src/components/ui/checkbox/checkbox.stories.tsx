import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'

import { checkboxRecipe } from '@yaniverse/design/recipes'

import { Checkbox } from '#/components/index.ts'
import { StoryGrid, StorySection } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const intentOptions = getKeys(checkboxRecipe.variants.intent)
const sizeOptions = getKeys(checkboxRecipe.variants.size)
const roundedOptions = getKeys(checkboxRecipe.variants.rounded)

const meta = {
  component: Checkbox,
  parameters: { layout: 'centered' },
  render: (args) => <Checkbox {...args}>订阅通知</Checkbox>,
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
} satisfies Story

export const Sizes = {
  name: '尺寸矩阵',
  parameters: { layout: 'padded' },
  render: (args) => (
    <StorySection description="intent × size 全矩阵（intent 外循环 × size 内循环）">
      <StoryGrid columns={sizeOptions.length}>
        {intentOptions.map((intent) =>
          sizeOptions.map((size) => (
            <Checkbox key={`${size}-${intent}`} {...args} intent={intent} size={size} defaultChecked>
              订阅通知
            </Checkbox>
          )),
        )}
      </StoryGrid>
    </StorySection>
  ),
} satisfies Story

export const Rounded = {
  name: '圆角矩阵',
  parameters: { layout: 'padded' },
  render: (args) => (
    <StorySection description="rounded × intent 全矩阵（与尺寸矩阵同构）">
      <StoryGrid columns={roundedOptions.length}>
        {intentOptions.map((intent) =>
          roundedOptions.map((rounded) => (
            <Checkbox key={`${rounded}-${intent}`} {...args} intent={intent} rounded={rounded} defaultChecked>
              订阅通知
            </Checkbox>
          )),
        )}
      </StoryGrid>
    </StorySection>
  ),
} satisfies Story

export const Indeterminate = {
  name: '半选态',
  args: { checked: 'indeterminate' },
  render: (args) => (
    <StorySection description="半选态 × intent">
      {intentOptions.map((intent) => (
        <Checkbox key={intent} {...args} intent={intent}>
          订阅通知
        </Checkbox>
      ))}
    </StorySection>
  ),
} satisfies Story

export const Disabled = {
  name: '禁用态',
  args: { disabled: true, defaultChecked: true },
  render: (args) => (
    <StorySection description="禁用态 × intent">
      {intentOptions.map((intent) => (
        <Checkbox key={intent} {...args} intent={intent}>
          订阅通知
        </Checkbox>
      ))}
    </StorySection>
  ),
} satisfies Story

export const Group = {
  name: '复选组',
  render: (args) => (
    <StorySection description="Group 意图透传（组定 intent，项跟随）">
      {intentOptions.map((intent) => (
        <Checkbox.Group key={intent} intent={intent}>
          <Checkbox {...args} defaultChecked>
            选项一
          </Checkbox>
          <Checkbox {...args}>选项二</Checkbox>
          <Checkbox {...args} defaultChecked="indeterminate">
            选项三
          </Checkbox>
        </Checkbox.Group>
      ))}
    </StorySection>
  ),
} satisfies Story

export const Composition = {
  name: '自拼装',
  render: (args) => (
    <Checkbox.Root {...args} defaultChecked>
      <Checkbox.Control>
        <Checkbox.Indicator />
      </Checkbox.Control>
      <Checkbox.Label>订阅通知</Checkbox.Label>
    </Checkbox.Root>
  ),
} satisfies Story

export const Interaction = {
  name: '交互校验',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const checkbox = canvas.getByRole('checkbox')
    await expect(checkbox).not.toBeChecked()
    await userEvent.click(checkbox)
    await expect(checkbox).toBeChecked()
  },
} satisfies Story

export const WithoutVisibleLabel = {
  name: '无可见文案（sr-only Label）',
  render: () => (
    <StorySection description="icon-only：parts 拼装 + `Label` 的 `sr-only`——Ark machine 的 aria-labelledby 有真实落点；`aria-label` 落 root <label> 不成立（见 KB 0062）">
      <StoryGrid columns={3}>
        {['全选当前页', '选择该行', '通知'].map((label) => (
          <Checkbox.Root key={label} defaultChecked>
            <Checkbox.Control>
              <Checkbox.Indicator />
            </Checkbox.Control>
            <Checkbox.Label className="sr-only">{label}</Checkbox.Label>
          </Checkbox.Root>
        ))}
      </StoryGrid>
    </StorySection>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('checkbox', { name: '全选当前页' })).toBeChecked()
  },
} satisfies Story
