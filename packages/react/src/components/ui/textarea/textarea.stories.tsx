import { expect, userEvent, within } from 'storybook/test'

import { Textarea } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import CompositeExample from './examples/composite.tsx'
import CopyableExample from './examples/copyable.tsx'
import CountSoftLimitExample from './examples/count-soft-limit.tsx'
import ResizeExample from './examples/resize.tsx'
import RoundedExample from './examples/rounded.tsx'
import SizesExample from './examples/sizes.tsx'
import StatesExample from './examples/states.tsx'
import TranslationsExample from './examples/translations.tsx'
import VariantsExample from './examples/variants.tsx'
import WithCountExample from './examples/with-count.tsx'

const meta = preview.meta({
  component: Textarea,
})

/** stub 剪贴板 API，使复制成功不依赖浏览器权限，play 断言确定性（同 ui/input） */
function stubClipboard() {
  Object.defineProperty(navigator, 'clipboard', {
    value: { writeText: async () => {} },
    configurable: true,
  })
}

export const Basic = meta.story({ render: BasicExample })
export const Variants = meta.story({ render: VariantsExample })
export const Sizes = meta.story({ render: SizesExample })
export const Rounded = meta.story({ render: RoundedExample })
export const Resize = meta.story({ args: { resize: true }, render: ResizeExample })
export const States = meta.story({ render: StatesExample })
export const Copyable = meta.story({
  render: CopyableExample,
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
})
export const WithCount = meta.story({
  render: WithCountExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('5/20')).toBeInTheDocument()
    await userEvent.type(canvas.getByRole('textbox'), '!')
    // Count 读 Root 上下文值，输入即更新；常显浮层不占布局。
    // 硬限形态（内层 maxLength 原生截断）永远到不了超限——data-exceeded 的改动验证见「软限制」故事
    await expect(canvas.getByText('6/20')).toBeInTheDocument()
  },
})
export const CountSoftLimit = meta.story({
  render: CountSoftLimitExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // 软限：值 5 已越过上限 4 → 22/20 二形态下唯一到达超限的通道，data-exceeded 落位
    await expect(canvas.getByText('5/4')).toBeInTheDocument()
    const count = canvas.getByText('5/4')
    await expect(count).toHaveAttribute('data-exceeded', '')
  },
})
export const Composite = meta.story({
  render: CompositeExample,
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
})
export const Translations = meta.story({
  render: TranslationsExample,
  play: async ({ canvasElement }) => {
    const count = canvasElement.querySelector('[data-textarea-count]')
    await expect(count).toHaveTextContent('4 字（上限 200）')
  },
})
