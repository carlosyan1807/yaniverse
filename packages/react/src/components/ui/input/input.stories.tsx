import { expect, userEvent, within } from 'storybook/test'

import { IconSearch, Input } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import ClearableExample from './examples/clearable.tsx'
import CompositeExample from './examples/composite.tsx'
import ControlledExample from './examples/controlled.tsx'
import CopyableExample from './examples/copyable.tsx'
import InGroupExample from './examples/in-group.tsx'
import RoundedExample from './examples/rounded.tsx'
import SizesExample from './examples/sizes.tsx'
import StatesExample from './examples/states.tsx'
import TranslationsExample from './examples/translations.tsx'
import VariantsExample from './examples/variants.tsx'
import WithDecorationsExample from './examples/with-decorations.tsx'

const meta = preview.meta({
  component: Input,
  args: { placeholder: '请输入…' },
})

export const Basic = meta.story({
  render: BasicExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox')
    await userEvent.type(input, 'hello')
    await expect(input).toHaveValue('hello')
  },
})

export const Sizes = meta.story({ render: SizesExample })

export const Variants = meta.story({ render: VariantsExample })

export const Rounded = meta.story({ render: RoundedExample })

export const WithDecorations = meta.story({
  args: { copyable: true, clearable: true, leading: <IconSearch />, trailing: <span>⌘K</span>, placeholder: '搜索…' },
  render: WithDecorationsExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // type-first（初始无值：clear 触发器不渲染，copy 空值禁）→ 输入后半套触发器联动
    const input = canvas.getByPlaceholderText<HTMLInputElement>('搜索…')
    await userEvent.type(input, 'hello')
    await expect(canvas.getByText('⌘K')).toBeInTheDocument()
    await expect(canvas.getByRole('button', { name: '清除' })).toBeEnabled()
    await expect(canvas.getByRole('button', { name: '复制' })).toBeEnabled()
  },
})

export const InGroup = meta.story({
  render: InGroupExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // 结构：addon 文本位持框在 group root 内（.com 取首个 inline-end 实例）
    const group = canvas.getAllByText('.com')[0]?.closest('[data-input-group-root]')
    await expect(group).not.toBeNull()
    // 组内 invalid：元素面正确落 aria-invalid（观感染色由 has- 反查通道执行）
    await expect(canvas.getByPlaceholderText('0.00')).toHaveAttribute('aria-invalid', 'true')
    // 触发器并组：有值的搜索组双触发器齐备可用
    await expect(canvas.getByPlaceholderText('搜索内容')).toHaveValue('yaniverse')
    await expect(canvas.getByRole('button', { name: '清除' })).toBeEnabled()
    const copyButtons = canvas.getAllByRole<HTMLButtonElement>('button', { name: '复制' })
    // 搜索组 / ID 组 / token 组三份 copy：搜索与 ID 可用，token 空值禁
    await expect(copyButtons).toHaveLength(3)
    await expect(copyButtons[2]?.disabled).toBe(true)
    // 禁用组：input 与双 addon 同框，元素面 disabled 落位
    await expect(canvas.getByPlaceholderText('已停用域')).toBeDisabled()
    // block-start 说明位 + 只读回显组：copy 放行（读行为）
    await expect(canvas.getByDisplayValue<HTMLInputElement>('usr_9f27ac41').readOnly).toBe(true)
    // 组内 label 让位断言
    await expect(canvas.queryByText('组内让位')).toBeNull()
  },
})

export const Clearable = meta.story({
  args: { clearable: true, defaultValue: 'yaniverse', className: 'w-64' },
  render: ClearableExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // 有值 → 触发器在；点击 → 值清空 + 触发器收起（无值不渲染）
    const input = canvas.getByRole('textbox')
    await expect(input).toHaveValue('yaniverse')
    await userEvent.click(canvas.getByRole('button', { name: '清除' }))
    await expect(input).toHaveValue('')
    await expect(canvas.queryByRole('button', { name: '清除' })).toBeNull()
  },
})

export const Controlled = meta.story({
  args: { clearable: true },
  render: ControlledExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // 输入事件 → setState → 值链同步（受控协议链；段落投影与 value 同源断言取元素面）
    const input = canvas.getByPlaceholderText<HTMLInputElement>('请输入…')
    await expect(input).toHaveValue('ABC')
    await userEvent.type(input, 'xyz')
    await expect(input).toHaveValue('ABCxyz')
  },
})

export const Copyable = meta.story({
  args: { copyable: true, defaultValue: 'yaniverse' },
  render: CopyableExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // 值非空 → 触发器可用（click 断言跳过：clipboard 权限依环境，行为由 onCopy 调用方接）
    const copyButtons = canvas.getAllByRole<HTMLButtonElement>('button', { name: '复制' })
    await expect(copyButtons).toHaveLength(2)
    await expect(copyButtons[0]?.disabled).toBe(false)
    await expect(copyButtons[1]?.disabled).toBe(false)
  },
})

export const States = meta.story({
  render: StatesExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('textbox', { name: '必填 variant:outline' })).toBeRequired()
    const requiredLabel = canvas.getByText('必填 variant:outline')
    await expect(requiredLabel).toHaveAttribute('data-required', '')
  },
})

export const Composite = meta.story({
  render: CompositeExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox')
    await userEvent.type(input, 'carlos')
    await expect(canvas.getByRole('button', { name: '清除' })).toBeInTheDocument()
    await expect(canvas.getByRole('button', { name: '复制' })).toBeInTheDocument()
  },
})

export const Translations = meta.story({
  render: TranslationsExample,
  play: async ({ canvasElement }) => {
    const clear = within(canvasElement).getByRole('button', { name: '清空内容' })
    const copy = within(canvasElement).getByRole('button', { name: '复制到剪贴板' })
    await expect(clear).toBeInTheDocument()
    await expect(copy).toBeInTheDocument()
  },
})
