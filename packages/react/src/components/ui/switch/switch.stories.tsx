import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'

import { switchRecipe } from '@yaniverse/design/recipes'

import { Switch } from '#/components/index.ts'
import { StoryGrid, StorySection } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const intentOptions = getKeys(switchRecipe.variants.intent)
const sizeOptions = getKeys(switchRecipe.variants.size)

const meta = {
  component: Switch,
  parameters: { layout: 'centered' },
  render: (args) => (
    <Switch.Root {...args}>
      <Switch.Control>
        <Switch.Thumb />
      </Switch.Control>
      <Switch.Label>启用推送</Switch.Label>
    </Switch.Root>
  ),
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
} satisfies Story

export const Sizes = {
  name: '尺寸矩阵',
  parameters: { layout: 'padded' },
  render: (args) => (
    <StorySection description="intent × size 全矩阵（checkbox 尺寸矩阵同构）">
      <StoryGrid columns={sizeOptions.length}>
        {intentOptions.map((intent) =>
          sizeOptions.map((size) => (
            <Switch.Root key={`${size}-${intent}`} {...args} intent={intent} size={size} defaultChecked>
              <Switch.Control>
                <Switch.Thumb />
              </Switch.Control>
              <Switch.Label>启用推送</Switch.Label>
            </Switch.Root>
          )),
        )}
      </StoryGrid>
    </StorySection>
  ),
} satisfies Story

export const WithThumbContent = {
  name: 'Thumb 图标装饰',
  render: () => (
    <Switch.Root defaultChecked>
      <Switch.Control>
        <Switch.Thumb>
          <span>🌞</span>
        </Switch.Thumb>
      </Switch.Control>
      <Switch.Label>带图标装饰</Switch.Label>
    </Switch.Root>
  ),
} satisfies Story

export const Disabled = {
  name: '禁用态',
  args: { disabled: true, defaultChecked: true },
  render: (args) => (
    <StorySection description="禁用态 × intent（checkbox 禁用态同构）">
      {intentOptions.map((intent) => (
        <Switch.Root key={intent} {...args} intent={intent}>
          <Switch.Control>
            <Switch.Thumb />
          </Switch.Control>
          <Switch.Label>启用推送</Switch.Label>
        </Switch.Root>
      ))}
    </StorySection>
  ),
} satisfies Story

export const Interaction = {
  name: '交互校验',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // ark switch 渲染 <input type="checkbox">（无 role="switch"），testing-library 推为 checkbox role
    const switchEl = canvas.getByRole('checkbox')
    await expect(switchEl).not.toBeChecked()
    await userEvent.click(switchEl)
    await expect(switchEl).toBeChecked()
  },
} satisfies Story

export const WithoutVisibleLabel = {
  name: '无可见文案（sr-only Label）',
  render: () => (
    <StorySection description="icon-only：parts 拼装 + `Label` 的 `sr-only`——Ark machine 的 aria-labelledby 有真实落点；`aria-label` 落 root <label> 不成立（见 KB 0062）">
      <StoryGrid columns={3}>
        {['斑马纹', '网格线', '撑满高度'].map((label) => (
          <Switch.Root key={label} defaultChecked>
            <Switch.Control>
              <Switch.Thumb />
            </Switch.Control>
            <Switch.Label className="sr-only">{label}</Switch.Label>
          </Switch.Root>
        ))}
      </StoryGrid>
    </StorySection>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('checkbox', { name: '斑马纹' })).toBeChecked()
  },
} satisfies Story
