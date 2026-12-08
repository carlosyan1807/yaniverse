import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import type { StepsRootProps } from '#/components/index.ts'
import { Steps } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'

const meta = {
  component: Steps,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Steps>

export default meta
type Story = StoryObj<typeof meta>

const items = ['账户', '资料', '完成']

export const Default = {
  name: '基础用法',
  render: (args) => (
    <div className="w-96">
      <Steps count={items.length} {...args}>
        <Steps.List>
          {items.map((label, index) => (
            <Steps.Item key={label} index={index}>
              <Steps.Trigger>
                <Steps.Indicator>{index + 1}</Steps.Indicator>
                {label}
              </Steps.Trigger>
              {index < items.length - 1 ? <Steps.Separator /> : null}
            </Steps.Item>
          ))}
        </Steps.List>
        {items.map((label, index) => (
          <Steps.Content key={label} index={index}>
            第 {index + 1} 步：{label}
          </Steps.Content>
        ))}
        <div className="flex justify-between">
          <Steps.PrevTrigger>上一步</Steps.PrevTrigger>
          <Steps.NextTrigger>下一步</Steps.NextTrigger>
        </div>
      </Steps>
    </div>
  ),
} satisfies Story

function Wizard(props: StepsRootProps) {
  return (
    <div className="w-96">
      <Steps count={items.length} {...props}>
        <Steps.List>
          {items.map((label, index) => (
            <Steps.Item key={label} index={index}>
              <Steps.Trigger>
                <Steps.Indicator>{index + 1}</Steps.Indicator>
                {label}
              </Steps.Trigger>
              {index < items.length - 1 ? <Steps.Separator /> : null}
            </Steps.Item>
          ))}
        </Steps.List>
        {items.map((label, index) => (
          <Steps.Content key={label} index={index}>
            第 {index + 1} 步：{label}
          </Steps.Content>
        ))}
        <div className="flex justify-between">
          <Steps.PrevTrigger>上一步</Steps.PrevTrigger>
          <Steps.NextTrigger>下一步</Steps.NextTrigger>
        </div>
      </Steps>
    </div>
  )
}

export const Controlled = {
  name: '受控',
  render: (args) => {
    const [step, setStep] = useState(0)
    return (
      <StorySection description="step + onStepChange 外部持有步号">
        <Wizard {...args} step={step} onStepChange={(details) => setStep(details.step)} />
        <output className="text-sm text-ink-dim">
          当前第 {step + 1} 步：{items[step]}
        </output>
      </StorySection>
    )
  },
} satisfies Story

export const Linear = {
  name: '线性',
  render: (args) => (
    <StorySection description="linear 强制按序（不可点跳未达步骤，手动验收：点第三步无反应）">
      <Wizard {...args} linear />
    </StorySection>
  ),
} satisfies Story

export const Vertical = {
  name: '竖向',
  render: (args) => (
    <StorySection description="orientation=vertical 纵排">
      <Wizard {...args} orientation="vertical" />
    </StorySection>
  ),
} satisfies Story
