import type { Meta, StoryObj } from '@storybook/react-vite'
import { Fragment, useState } from 'react'
import { expect, userEvent, within } from 'storybook/test'

import { inputRecipe } from '@yaniverse/design/recipes'

import { IconSearch, IconUser, Input, InputGroup } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const variantOptions = getKeys(inputRecipe.variants.variant)
const roundedOptions = getKeys(inputRecipe.variants.rounded)
const sizeOptions = getKeys(inputRecipe.variants.size)

const meta = {
  component: Input,
  args: { placeholder: '请输入…' },
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox')
    await userEvent.type(input, 'hello')
    await expect(input).toHaveValue('hello')
  },
} satisfies Story

export const Sizes = {
  name: '尺寸',
  render: (args) => (
    <StorySection description="size 全档" className="w-64">
      {sizeOptions.map((size) => (
        <Input key={size} {...args} size={size} placeholder={`size: ${String(size)}`} />
      ))}
    </StorySection>
  ),
} satisfies Story

export const Variants = {
  name: '变体',
  render: (args) => (
    <StorySection description="variant 全档" className="w-64">
      {variantOptions.map((variant) => (
        <Input key={variant} {...args} variant={variant} placeholder={`variant: ${String(variant)}`} />
      ))}
    </StorySection>
  ),
} satisfies Story

export const Rounded = {
  name: '圆角',
  render: (args) => (
    <StorySection description="rounded 全档" className="w-64">
      {roundedOptions.map((rounded) => (
        <Input key={rounded} {...args} rounded={rounded} placeholder={`rounded: ${String(rounded)}`} />
      ))}
    </StorySection>
  ),
} satisfies Story

export const WithDecorations = {
  name: '前后装饰',
  args: { copyable: true, clearable: true, leading: <IconSearch />, trailing: <span>⌘K</span>, placeholder: '搜索…' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // type-first（初始无值：clear 触发器不渲染，copy 空值禁）→ 输入后半套触发器联动
    const input = canvas.getByPlaceholderText<HTMLInputElement>('搜索…')
    await userEvent.type(input, 'hello')
    await expect(canvas.getByText('⌘K')).toBeInTheDocument()
    await expect(canvas.getByRole('button', { name: '清除' })).toBeEnabled()
    await expect(canvas.getByRole('button', { name: '复制' })).toBeEnabled()
  },
} satisfies Story

export const InGroup = {
  name: '在 InputGroup 中使用',
  render: (args) => (
    <div className="grid grid-cols-2 items-start gap-6">
      <StorySection description="文本 addon 前后缀（域名 / 金额），组内 invalid 染色走 host 反查">
        <InputGroup>
          <InputGroup.Addon>
            <span>https://</span>
          </InputGroup.Addon>
          <Input {...args} placeholder="yoursite" />
          <InputGroup.Addon align="inline-end">
            <span>.com</span>
          </InputGroup.Addon>
        </InputGroup>
        <InputGroup>
          <InputGroup.Addon>
            <span>$</span>
          </InputGroup.Addon>
          <Input {...args} invalid placeholder="0.00" />
          <InputGroup.Addon align="inline-end">
            <span>CNY</span>
          </InputGroup.Addon>
        </InputGroup>
      </StorySection>
      <StorySection description="触发器并组（clear/copy 与 icon addon 同框）+ 禁用组">
        <InputGroup>
          <InputGroup.Addon>
            <IconSearch />
          </InputGroup.Addon>
          <Input {...args} defaultValue="yaniverse" clearable copyable placeholder="搜索内容" />
        </InputGroup>
        <InputGroup>
          <InputGroup.Addon>
            <span>https://</span>
          </InputGroup.Addon>
          <Input {...args} disabled placeholder="已停用域" />
          <InputGroup.Addon align="inline-end">
            <span>.com</span>
          </InputGroup.Addon>
        </InputGroup>
      </StorySection>
      <StorySection description="block-start 说明位（组内上下 append，多轴 addon）">
        <InputGroup>
          <InputGroup.Addon align="block-start">
            <span>账号 ID（系统生成）</span>
          </InputGroup.Addon>
          <Input {...args} readOnly defaultValue="usr_9f27ac41" copyable placeholder="只读回显" />
        </InputGroup>
        <InputGroup>
          <InputGroup.Addon align="block-start">
            <span>访问令牌</span>
          </InputGroup.Addon>
          <Input {...args} copyable placeholder="暂无令牌" />
        </InputGroup>
      </StorySection>
      <StorySection description="组内误传 label 时静默不入渲染树（组内 label 语义归外层）" className="w-64">
        <InputGroup>
          <InputGroup.Addon>
            <IconUser />
          </InputGroup.Addon>
          <Input label="组内让位" placeholder="无标签行" {...args} />
        </InputGroup>
      </StorySection>
    </div>
  ),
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
} satisfies Story

export const Clearable = {
  name: '可清空',
  args: { clearable: true, defaultValue: 'yaniverse', className: 'w-64' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // 有值 → 触发器在；点击 → 值清空 + 触发器收起（无值不渲染）
    const input = canvas.getByRole('textbox')
    await expect(input).toHaveValue('yaniverse')
    await userEvent.click(canvas.getByRole('button', { name: '清除' }))
    await expect(input).toHaveValue('')
    await expect(canvas.queryByRole('button', { name: '清除' })).toBeNull()
  },
} satisfies Story

export const Controlled = {
  name: '受控',
  args: { clearable: true },
  render: (args) => {
    const [value, setValue] = useState('ABC')
    return (
      <StorySection description="受控值 + 输出">
        <Input {...args} value={value} onChange={(event) => setValue(event.currentTarget.value)} />
        <p className="text-sm text-ink-dim">当前值：{value}</p>
      </StorySection>
    )
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // 输入事件 → setState → 值链同步（受控协议链；段落投影与 value 同源断言取元素面）
    const input = canvas.getByPlaceholderText<HTMLInputElement>('请输入…')
    await expect(input).toHaveValue('ABC')
    await userEvent.type(input, 'xyz')
    await expect(input).toHaveValue('ABCxyz')
  },
} satisfies Story

export const Copyable = {
  name: '可复制',
  args: { copyable: true, defaultValue: 'yaniverse' },
  render: (args) => (
    <StorySection description="复制到剪贴板" className="w-64">
      <Input {...args} />
      <Input.Root className="w-64">
        <Input.Control>
          <Input.Input defaultValue="yaniverse" />
          <Input.CopyTrigger>{(isCopied) => <span>{isCopied ? '✔️' : '📄'}</span>}</Input.CopyTrigger>
        </Input.Control>
      </Input.Root>
    </StorySection>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // 值非空 → 触发器可用（click 断言跳过：clipboard 权限依环境，行为由 onCopy 调用方接）
    const copyButtons = canvas.getAllByRole<HTMLButtonElement>('button', { name: '复制' })
    await expect(copyButtons).toHaveLength(2)
    await expect(copyButtons[0]?.disabled).toBe(false)
    await expect(copyButtons[1]?.disabled).toBe(false)
  },
} satisfies Story

export const States = {
  name: '状态：禁用/无效/只读/必填',
  render: (args) => (
    <div className="grid grid-cols-2 items-start gap-6">
      <StorySection description="disabled / invalid / readOnly / required" className="w-64">
        {variantOptions.map((variant) => (
          <Fragment key={variant}>
            <Input {...args} variant={variant} disabled placeholder={`禁用 variant:${variant}`} />
            <Input {...args} variant={variant} invalid placeholder={`无效 variant:${variant}`} />
            <Input {...args} variant={variant} readOnly defaultValue="只读值" placeholder={`只读 variant:${variant}`} />
            <Input {...args} variant={variant} required label={`必填 variant:${variant}`} />
          </Fragment>
        ))}
      </StorySection>
      <StorySection description="readOnly 禁清空（改值）不禁复制（读行为）" className="w-64">
        <Input {...args} readOnly defaultValue="yaniverse" copyable clearable />
      </StorySection>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('textbox', { name: '必填 variant:outline' })).toBeRequired()
    const requiredLabel = canvas.getByText('必填 variant:outline')
    await expect(requiredLabel).toHaveAttribute('data-required', '')
  },
} satisfies Story

export const Composite = {
  name: '复合形态',
  render: () => (
    <Input.Root className="w-64" size="md">
      <Input.Control>
        <Input.Input placeholder="用户名" />
        <Input.ClearTrigger />
        <Input.CopyTrigger />
      </Input.Control>
    </Input.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox')
    await userEvent.type(input, 'carlos')
    await expect(canvas.getByRole('button', { name: '清除' })).toBeInTheDocument()
    await expect(canvas.getByRole('button', { name: '复制' })).toBeInTheDocument()
  },
} satisfies Story

export const Translations = {
  name: '自定义文案',
  render: () => (
    <Input
      className="w-72"
      defaultValue="示例内容"
      clearable
      copyable
      translations={{ clearTrigger: '清空内容', copyTrigger: '复制到剪贴板' }}
    />
  ),
  play: async ({ canvasElement }) => {
    const clear = within(canvasElement).getByRole('button', { name: '清空内容' })
    const copy = within(canvasElement).getByRole('button', { name: '复制到剪贴板' })
    await expect(clear).toBeInTheDocument()
    await expect(copy).toBeInTheDocument()
  },
} satisfies Story
