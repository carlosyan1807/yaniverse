import type { Meta, StoryObj } from '@storybook/react-vite'
import { Fragment, useState } from 'react'

import { numberInputRecipe } from '@yaniverse/design/recipes'

import { NumberInput } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const variantOptions = getKeys(numberInputRecipe.variants.variant)
const sizeOptions = getKeys(numberInputRecipe.variants.size)
const roundedOptions = getKeys(numberInputRecipe.variants.rounded)

const meta = {
  component: NumberInput,
  args: { defaultValue: '5' },
  parameters: { layout: 'centered' },
} satisfies Meta<typeof NumberInput>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  render: (args) => (
    <NumberInput {...args}>
      <NumberInput.Label>数量</NumberInput.Label>
      <NumberInput.Control>
        <NumberInput.Input />
        <NumberInput.IncrementTrigger />
        <NumberInput.DecrementTrigger />
      </NumberInput.Control>
    </NumberInput>
  ),
} satisfies Story

export const Variants = {
  name: '变体',
  render: (args) => (
    <StorySection description="variant 全档" className="w-64">
      {variantOptions.map((variant) => (
        <NumberInput key={variant} {...args} variant={variant}>
          <NumberInput.Label>variant={variant}</NumberInput.Label>
          <NumberInput.Control>
            <NumberInput.Input />
            <NumberInput.IncrementTrigger />
            <NumberInput.DecrementTrigger />
          </NumberInput.Control>
        </NumberInput>
      ))}
    </StorySection>
  ),
} satisfies Story

export const Sizes = {
  name: '尺寸',
  render: (args) => (
    <StorySection description="size 全档" className="w-64">
      {sizeOptions.map((size) => (
        <NumberInput key={size} {...args} size={size}>
          <NumberInput.Label>size={size}</NumberInput.Label>
          <NumberInput.Control>
            <NumberInput.Input />
            <NumberInput.IncrementTrigger />
            <NumberInput.DecrementTrigger />
          </NumberInput.Control>
        </NumberInput>
      ))}
    </StorySection>
  ),
} satisfies Story

export const Rounded = {
  name: '圆角',
  render: (args) => (
    <StorySection description="rounded 全档" className="w-64">
      {roundedOptions.map((rounded) => (
        <NumberInput key={rounded} {...args} rounded={rounded}>
          <NumberInput.Label>rounded={rounded}</NumberInput.Label>
          <NumberInput.Control>
            <NumberInput.Input />
            <NumberInput.IncrementTrigger />
            <NumberInput.DecrementTrigger />
          </NumberInput.Control>
        </NumberInput>
      ))}
    </StorySection>
  ),
} satisfies Story

export const States = {
  name: '禁用与无效',
  render: (args) => (
    <StorySection description="disabled / aria-invalid" className="w-64">
      {variantOptions.map((variant) => (
        <Fragment key={variant}>
          <NumberInput key={variant} {...args} variant={variant} disabled>
            <NumberInput.Label>variant={variant} disabled=true</NumberInput.Label>
            <NumberInput.Control>
              <NumberInput.Input />
              <NumberInput.IncrementTrigger />
              <NumberInput.DecrementTrigger />
            </NumberInput.Control>
          </NumberInput>
          <NumberInput key={variant} {...args} variant={variant} invalid>
            <NumberInput.Label>variant={variant} invalid=true</NumberInput.Label>
            <NumberInput.Control>
              <NumberInput.Input />
              <NumberInput.IncrementTrigger />
              <NumberInput.DecrementTrigger />
            </NumberInput.Control>
          </NumberInput>
        </Fragment>
      ))}
    </StorySection>
  ),
} satisfies Story

export const Controlled = {
  name: '受控',
  render: (args) => {
    // 受控务必用 string 持有（货币/千分位等格式下转 number 会丢格式，官方指南原话）
    const [value, setValue] = useState('5')
    return (
      <StorySection description="value + onValueChange 字符串持有">
        <NumberInput {...args} value={value} onValueChange={(details) => setValue(details.value)} className="w-40">
          <NumberInput.Label>数量</NumberInput.Label>
          <NumberInput.Control>
            <NumberInput.Input />
            <NumberInput.IncrementTrigger />
            <NumberInput.DecrementTrigger />
          </NumberInput.Control>
        </NumberInput>
        <output className="text-sm text-ink-dim">当前值：{value}</output>
      </StorySection>
    )
  },
} satisfies Story

export const Constraints = {
  name: '约束',
  render: (args) => (
    <StorySection description="min 0 / max 10 / step 2（越界钳制，blur 时收敛）">
      <NumberInput {...args} defaultValue="4" min={0} max={10} step={2} className="w-40">
        <NumberInput.Label>数量（0～10，步进 2）</NumberInput.Label>
        <NumberInput.Control>
          <NumberInput.Input />
          <NumberInput.IncrementTrigger />
          <NumberInput.DecrementTrigger />
        </NumberInput.Control>
      </NumberInput>
    </StorySection>
  ),
} satisfies Story

export const Format = {
  name: '货币格式',
  render: (args) => (
    <StorySection description="formatOptions 走 Intl.NumberFormat（¥ 千分位 + 2 位小数）">
      <NumberInput
        {...args}
        defaultValue="1280"
        formatOptions={{ style: 'currency', currency: 'CNY' }}
        className="w-48">
        <NumberInput.Label>金额</NumberInput.Label>
        <NumberInput.Control>
          <NumberInput.Input />
          <NumberInput.IncrementTrigger />
          <NumberInput.DecrementTrigger />
        </NumberInput.Control>
      </NumberInput>
    </StorySection>
  ),
} satisfies Story
