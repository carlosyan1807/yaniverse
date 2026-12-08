import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'

import { textareaRecipe } from '@yaniverse/design/recipes'

import { Textarea } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const variantOptions = getKeys(textareaRecipe.variants.variant)
const roundedOptions = getKeys(textareaRecipe.variants.rounded)
const sizeOptions = getKeys(textareaRecipe.variants.size)

const meta = {
  component: Textarea,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  render: (args) => <Textarea {...args} className="w-72" label="备注" placeholder="随便写点什么…" />,
} satisfies Story

export const Variants = {
  name: '变体',
  render: (args) => (
    <StorySection description="variant 全档" className="w-64">
      {variantOptions.map((variant) => (
        <Textarea key={variant} {...args} variant={variant} placeholder={`variant: ${String(variant)}`} />
      ))}
    </StorySection>
  ),
} satisfies Story

export const Sizes = {
  name: '尺寸',
  render: (args) => (
    <StorySection description="size 全档" className="w-64">
      {sizeOptions.map((size) => (
        <Textarea key={size} {...args} size={size} placeholder={`size: ${String(size)}`} />
      ))}
    </StorySection>
  ),
} satisfies Story

export const Rounded = {
  name: '圆角',
  render: (args) => (
    <StorySection description="rounded 全档" className="w-64">
      {roundedOptions.map((rounded) => (
        <Textarea key={rounded} {...args} rounded={rounded} placeholder={`rounded: ${String(rounded)}`} />
      ))}
    </StorySection>
  ),
} satisfies Story

export const Resize = {
  name: '调整大小',
  args: { resize: true },
  render: (args) => (
    <StorySection description="resize" className="w-64">
      {variantOptions.map((variant) => (
        <Textarea key={variant} {...args} variant={variant} placeholder={`variant: ${String(variant)}`} />
      ))}
    </StorySection>
  ),
} satisfies Story

export const States = {
  name: '状态',
  render: () => (
    <StorySection description="禁用 / 错误态" className="w-72">
      <Textarea label="禁用" disabled defaultValue="不可编辑的内容" />
      <Textarea label="错误态" aria-invalid defaultValue="非法输入" />
    </StorySection>
  ),
} satisfies Story

/** stub 剪贴板 API，使复制成功不依赖浏览器权限，play 断言确定性（同 ui/input） */
function stubClipboard() {
  Object.defineProperty(navigator, 'clipboard', {
    value: { writeText: async () => {} },
    configurable: true,
  })
}

export const Copyable = {
  name: '可复制（默认图标切换）',
  render: (args) => <Textarea {...args} className="w-72" label="备注" copyable defaultValue={'第一行\n第二行'} />,
  play: async ({ canvasElement }) => {
    stubClipboard()
    const canvas = within(canvasElement)
    const copyButton = canvas.getByRole('button', { name: '复制' })
    // 图标基座仅输出 data-iconset（无具体图标名）；切换语义用内容变化断言
    const iconBefore = copyButton.querySelector('svg')?.innerHTML
    await expect(copyButton.querySelector('svg')).toHaveAttribute('data-iconset', 'tabler')
    await userEvent.click(copyButton)
    // 复制成功后默认图标短暂切换为对勾（isCopied 计时驱动）
    await expect(copyButton.querySelector('svg')?.innerHTML).not.toBe(iconBefore)
    await expect(canvas.getByRole('textbox')).toHaveValue('第一行\n第二行')
  },
} satisfies Story

export const WithCount = {
  name: '字数统计（上限取 maxLength）',
  render: (args) => <Textarea {...args} className="w-72" label="简介" showCount maxLength={20} defaultValue="hello" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('5/20')).toBeInTheDocument()
    await userEvent.type(canvas.getByRole('textbox'), '!')
    // Count 读 Root 上下文值，输入即更新；常显浮层不占布局。
    // 硬限形态（内层 maxLength 原生截断）永远到不了超限——data-exceeded 的改动验证见「软限制」故事
    await expect(canvas.getByText('6/20')).toBeInTheDocument()
  },
} satisfies Story

export const CountSoftLimit = {
  name: '字数软限制：仅提示不截断',
  render: () => (
    <StorySection
      description="内层不传 maxLength（原生不截断），仅 Count 上限软提示——超限 data-exceeded 落位染红"
      className="w-72">
      <Textarea.Root className="w-72">
        <Textarea.Control>
          <Textarea.Textarea defaultValue="hello" />
          <Textarea.Count maxLength={4} />
        </Textarea.Control>
      </Textarea.Root>
    </StorySection>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // 软限：值 5 已越过上限 4 → 22/20 二形态下唯一到达超限的通道，data-exceeded 落位
    await expect(canvas.getByText('5/4')).toBeInTheDocument()
    const count = canvas.getByText('5/4')
    await expect(count).toHaveAttribute('data-exceeded', '')
  },
} satisfies Story

export const Composite = {
  name: '复合形态',
  render: () => (
    <Textarea.Root className="w-72" size="md" maxLength={200}>
      <Textarea.Label>备注</Textarea.Label>
      <Textarea.Control>
        <Textarea.Textarea rows={4} maxLength={200} defaultValue="组合形态" />
        <Textarea.CopyTrigger />
        <Textarea.Count />
      </Textarea.Control>
    </Textarea.Root>
  ),
  play: async ({ canvasElement }) => {
    stubClipboard()
    const canvas = within(canvasElement)
    // Label 经行为上下文关联内层 id，无需手动 htmlFor
    const textarea = canvas.getByLabelText('备注')
    await expect(textarea).toHaveValue('组合形态')
    await expect(canvas.getByText('4/200')).toBeInTheDocument()
    await userEvent.click(canvas.getByRole('button', { name: '复制' }))
    await userEvent.type(textarea, '！')
    await expect(canvas.getByText('5/200')).toBeInTheDocument()
  },
} satisfies Story

export const Translations = {
  name: '自定义文案',
  render: () => (
    <Textarea
      className="w-72"
      defaultValue="多行内容"
      maxLength={200}
      showCount
      translations={{
        count: ({ length, maxLength }) => `${length} 字（上限 ${maxLength}）`,
      }}
    />
  ),
  play: async ({ canvasElement }) => {
    const count = canvasElement.querySelector('[data-textarea-count]')
    await expect(count).toHaveTextContent('4 字（上限 200）')
  },
} satisfies Story
