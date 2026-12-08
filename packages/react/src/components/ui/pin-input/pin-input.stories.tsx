import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { PinInput } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'

const meta = {
  component: PinInput,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof PinInput>

export default meta
type Story = StoryObj<typeof meta>

const indexes = [0, 1, 2, 3]

export const Default = {
  name: '基础用法',
  render: (args) => (
    <PinInput {...args}>
      <PinInput.Label>验证码</PinInput.Label>
      <PinInput.Control>
        {indexes.map((index) => (
          <PinInput.Input key={index} index={index} />
        ))}
      </PinInput.Control>
    </PinInput>
  ),
} satisfies Story

export const Controlled = {
  name: '受控完成',
  render: (args) => {
    const [value, setValue] = useState<string[]>([])
    const [done, setDone] = useState('')
    return (
      <StorySection description="value + onValueChange 持有，onValueComplete 收网（填满即报）">
        <PinInput
          {...args}
          value={value}
          onValueChange={(details) => setValue(details.value)}
          onValueComplete={(details) => setDone(details.valueAsString)}>
          <PinInput.Label>验证码</PinInput.Label>
          <PinInput.Control>
            {indexes.map((index) => (
              <PinInput.Input key={index} index={index} />
            ))}
          </PinInput.Control>
        </PinInput>
        <output className="text-sm text-ink-dim">
          当前：{value.join('') || '无'}
          {done ? `（完成：${done}）` : ''}
        </output>
      </StorySection>
    )
  },
} satisfies Story

export const Masked = {
  name: '掩码',
  render: (args) => (
    <StorySection description="mask 密码式回显 + placeholder 自定义（缺省 ○）">
      <PinInput {...args} mask placeholder="*">
        <PinInput.Label>支付密码</PinInput.Label>
        <PinInput.Control>
          {indexes.map((index) => (
            <PinInput.Input key={index} index={index} />
          ))}
        </PinInput.Control>
      </PinInput>
    </StorySection>
  ),
} satisfies Story

export const States = {
  name: '状态',
  render: (args) => (
    <StorySection description="整机 disabled / invalid（HiddenInput 由 Root 内置，随行）">
      <PinInput {...args} disabled>
        <PinInput.Label>验证码（禁用）</PinInput.Label>
        <PinInput.Control>
          {indexes.map((index) => (
            <PinInput.Input key={index} index={index} />
          ))}
        </PinInput.Control>
      </PinInput>
      <PinInput {...args} invalid>
        <PinInput.Label>验证码（无效）</PinInput.Label>
        <PinInput.Control>
          {indexes.map((index) => (
            <PinInput.Input key={index} index={index} />
          ))}
        </PinInput.Control>
      </PinInput>
    </StorySection>
  ),
} satisfies Story
