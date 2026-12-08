import type { Meta, StoryObj } from '@storybook/react-vite'
import { Fragment, useState } from 'react'
import { expect, within } from 'storybook/test'

import { passwordInputRecipe } from '@yaniverse/design/recipes'

import { PasswordInput } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const variantOptions = getKeys(passwordInputRecipe.variants.variant)
const sizeOptions = getKeys(passwordInputRecipe.variants.size)
const roundedOptions = getKeys(passwordInputRecipe.variants.rounded)

const meta = {
  component: PasswordInput,
  args: { label: '密码', defaultValue: 'iampassword', placeholder: '请输入密码', className: 'w-64' },
  parameters: { layout: 'centered' },
} satisfies Meta<typeof PasswordInput>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
} satisfies Story

export const Sizes = {
  name: '尺寸',
  render: (args) => (
    <StorySection description="size 全档" className="w-64">
      {sizeOptions.map((size) => (
        <PasswordInput key={size} {...args} size={size} placeholder={`size: ${String(size)}`} />
      ))}
    </StorySection>
  ),
} satisfies Story

export const Variants = {
  name: '变体',
  render: (args) => (
    <StorySection description="variant 全档" className="w-64">
      {variantOptions.map((variant) => (
        <PasswordInput key={variant} {...args} variant={variant} placeholder={`variant: ${String(variant)}`} />
      ))}
    </StorySection>
  ),
} satisfies Story

export const Rounded = {
  name: '圆角',
  render: (args) => (
    <StorySection description="rounded 全档" className="w-64">
      {roundedOptions.map((rounded) => (
        <PasswordInput key={rounded} {...args} rounded={rounded} placeholder={`rounded: ${String(rounded)}`} />
      ))}
    </StorySection>
  ),
} satisfies Story

export const Sugar = {
  name: '完全体糖',
  render: (args) => (
    <div className="flex w-72 flex-col gap-2">
      <PasswordInput {...args} label="密码" placeholder="输入密码" />
      <PasswordInput {...args} label="带前置装饰" leading={<span>🔒</span>} placeholder="带前置装饰" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // eye 已迁 trailing 文档流：无 absolute 浮层，trigger 为盒内普通子件
    await expect(canvas.getByLabelText('密码')).toBeInTheDocument()
    await expect(canvas.getByLabelText('带前置装饰')).toBeInTheDocument()
  },
} satisfies Story

export const Assembly = {
  name: '自拼装',
  render: () => (
    <StorySection description="自拼装">
      <PasswordInput.Root>
        <PasswordInput.Label>密码</PasswordInput.Label>
        <PasswordInput.Control>
          <PasswordInput.Input placeholder="至少 6 位" defaultValue="我是密码" />
          <PasswordInput.VisibilityTrigger aria-label="切换显隐">
            <PasswordInput.Indicator fallback="😞">👀</PasswordInput.Indicator>
          </PasswordInput.VisibilityTrigger>
        </PasswordInput.Control>
      </PasswordInput.Root>
    </StorySection>
  ),
} satisfies Story

export const States = {
  name: '禁用与无效',
  render: (args) => (
    <StorySection description="禁用/无效">
      {variantOptions.map((variant) => (
        <Fragment key={variant}>
          <PasswordInput {...args} variant={variant} disabled />
          <PasswordInput {...args} variant={variant} invalid />
        </Fragment>
      ))}
    </StorySection>
  ),
} satisfies Story

export const Visibility = {
  name: '显隐受控',
  render: (args) => {
    const [visible, setVisible] = useState(false)
    return (
      <StorySection description="visible + onVisibilityChange 外部持有显隐（Indicator 缺省眼图标）">
        <PasswordInput
          {...args}
          label={`密码（当前${visible ? '明文' : '掩码'}）`}
          visible={visible}
          onVisibilityChange={(details) => setVisible(details.visible)}
        />
      </StorySection>
    )
  },
} satisfies Story

export const Validation = {
  name: '实时校验',
  render: (args) => {
    const [password, setPassword] = useState('')
    const valid = password.length >= 6
    return (
      <StorySection description="invalid 随长度动态翻转（6 位起 valid，未输入不报错）">
        <PasswordInput
          {...args}
          invalid={!valid && password.length > 0}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {password.length > 0 ? <output className="text-sm text-ink-dim">{valid ? '可用' : '至少 6 位'}</output> : null}
      </StorySection>
    )
  },
} satisfies Story
