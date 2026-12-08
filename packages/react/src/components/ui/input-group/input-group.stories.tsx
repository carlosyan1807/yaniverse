import type { Meta, StoryObj } from '@storybook/react-vite'

import { inputGroupRecipe } from '@yaniverse/design/recipes'

import {
  IconBell,
  IconCopy,
  IconFileTypeJs,
  IconLock,
  IconPlus,
  IconRefresh,
  IconStar,
  IconUser,
} from '#/components/icons/index.ts'
import type { InputGroupProps } from '#/components/index.ts'
import { Button, IconButton, Input, InputGroup, NumberInput, PasswordInput, Textarea } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const variantOptions = getKeys(inputGroupRecipe.variants.variant)
const sizeOptions = getKeys(inputGroupRecipe.variants.size)
const roundedOptions = getKeys(inputGroupRecipe.variants.rounded)

const meta = {
  component: InputGroup,
} satisfies Meta<typeof InputGroup>
export default meta

type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  render: (args) => (
    <StorySection description="variant 全档">
      <InputGroup {...args}>
        <Input placeholder="请输入" />
        <InputGroup.Addon>
          <IconUser />
        </InputGroup.Addon>
      </InputGroup>
      <InputGroup {...args} variant="subtle">
        <Input placeholder="请输入" />
        <InputGroup.Addon align="inline-end">
          <IconUser />
        </InputGroup.Addon>
      </InputGroup>
    </StorySection>
  ),
} satisfies Story

export const Variants = {
  name: '变体',
  render: (args) => (
    <StorySection description="variant 全档">
      {variantOptions.map((variant) => (
        <InputGroup key={variant} {...args} variant={variant}>
          <Input placeholder={`variant: ${variant}`} />
          <InputGroup.Addon>
            <IconUser />
          </InputGroup.Addon>
        </InputGroup>
      ))}
    </StorySection>
  ),
} satisfies Story

export const States = {
  name: '禁用与校验',
  render: (args) => (
    <StorySection description="禁用与无效">
      {variantOptions.map((variant) => (
        <InputGroup key={variant} {...args} variant={variant}>
          <Input placeholder={`variant: ${variant}`} disabled />
          <InputGroup.Addon>
            <IconUser />
          </InputGroup.Addon>
        </InputGroup>
      ))}
      {variantOptions.map((variant) => (
        <InputGroup key={variant} {...args} variant={variant}>
          <Input placeholder={`variant: ${variant}`} aria-invalid />
          <InputGroup.Addon>
            <IconUser />
          </InputGroup.Addon>
        </InputGroup>
      ))}
    </StorySection>
  ),
} satisfies Story

export const Sizes = {
  name: '尺寸',
  render: (args) => (
    <StorySection description="size 全档">
      {sizeOptions.map((size) => (
        <InputGroup key={size} {...args} size={size}>
          <Input placeholder={`size: ${size}`} />
          <InputGroup.Addon>
            <IconUser />
          </InputGroup.Addon>
        </InputGroup>
      ))}
    </StorySection>
  ),
} satisfies Story

export const Rounded = {
  name: '圆角',
  render: (args) => (
    <StorySection description="rounded 全档">
      {roundedOptions.map((rounded) => (
        <InputGroup key={rounded} {...args} rounded={rounded}>
          <Input placeholder={`rounded: ${rounded}`} />
          <InputGroup.Addon>
            <IconUser />
          </InputGroup.Addon>
        </InputGroup>
      ))}
    </StorySection>
  ),
} satisfies Story

export const Combinations = {
  name: '组合',
  render: (args) => (
    <StorySection description="与 NumberInput/PasswordInput/Textarea 组合">
      <InputGroup {...args}>
        <PasswordInput defaultValue="iampassword" />
        <InputGroup.Addon>
          密码
          <IconLock />
        </InputGroup.Addon>
      </InputGroup>
      <InputGroup {...args}>
        <NumberInput defaultValue="5">
          <NumberInput.Control>
            <NumberInput.Input />
            <NumberInput.IncrementTrigger />
            <NumberInput.DecrementTrigger />
          </NumberInput.Control>
        </NumberInput>
        <InputGroup.Addon>
          <IconStar />
        </InputGroup.Addon>
        <InputGroup.Addon align="inline-end">
          <IconBell />
        </InputGroup.Addon>
      </InputGroup>
      <TextareaDemo variant="subtle" />
      <TextareaDemo variant="subtle" aria-invalid />
      <TextareaDemo variant="outline" />
    </StorySection>
  ),
} satisfies Story

function TextareaDemo({ 'aria-invalid': ariaInvalid, ...props }: InputGroupProps) {
  return (
    <InputGroup {...props}>
      <Textarea placeholder="请输入" className="min-h-48" aria-invalid={ariaInvalid} />
      <InputGroup.Addon align="block-start" className="border-b border-b-seam">
        <span className="inline-flex items-center gap-1 text-sm text-ink-dim">
          <IconFileTypeJs /> <span className="font-mono">filename.js</span>
        </span>
        <IconButton className="ml-auto" size="sm" variant="ghost" aria-label="复制">
          <IconCopy />
        </IconButton>
      </InputGroup.Addon>
      <InputGroup.Addon align="block-end">
        <IconButton variant="subtle" size="sm" intent="neutral" aria-label="添加">
          <IconPlus />
        </IconButton>
        <div className="ms-auto flex items-center gap-1.5">
          <IconButton variant="subtle" size="sm" intent="neutral" aria-label="刷新">
            <IconRefresh />
          </IconButton>
          <Button size="sm" variant="solid" intent="primary">
            按钮
          </Button>
        </div>
      </InputGroup.Addon>
    </InputGroup>
  )
}
