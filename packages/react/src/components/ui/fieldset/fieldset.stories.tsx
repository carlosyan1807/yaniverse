import type { Meta, StoryObj } from '@storybook/react-vite'

import { Fieldset } from '#/components/index.ts'

const meta = {
  component: Fieldset,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Fieldset>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法（厚位）',
  render: (args) => (
    <Fieldset {...args} legend="账户信息" hint="请填写以下账户相关信息。" className="w-80">
      <div className="h-10 rounded border border-edge" />
    </Fieldset>
  ),
} satisfies Story

export const Parts = {
  name: '零件装配',
  render: (args) => (
    <Fieldset.Root {...args}>
      <Fieldset.Legend>账户信息</Fieldset.Legend>
      <Fieldset.HelperText>请填写以下账户相关信息。</Fieldset.HelperText>
      <div className="h-10 rounded border border-edge" />
    </Fieldset.Root>
  ),
} satisfies Story
