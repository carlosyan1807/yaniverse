import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { Editable } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'

const meta = {
  component: Editable,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Editable>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  render: (args) => (
    <Editable defaultValue="点击编辑" {...args}>
      <Editable.Label>昵称</Editable.Label>
      <Editable.Area>
        <Editable.Input />
        <Editable.Preview />
      </Editable.Area>
      <Editable.Control>
        <Editable.EditTrigger>编辑</Editable.EditTrigger>
        <Editable.SubmitTrigger>保存</Editable.SubmitTrigger>
        <Editable.CancelTrigger>取消</Editable.CancelTrigger>
      </Editable.Control>
    </Editable>
  ),
} satisfies Story

export const Controlled = {
  name: '受控',
  render: (args) => {
    const [value, setValue] = useState('点击编辑')
    return (
      <StorySection description="value + onValueChange 外部持有文本">
        <Editable {...args} value={value} onValueChange={(details) => setValue(details.value)}>
          <Editable.Label>昵称</Editable.Label>
          <Editable.Area>
            <Editable.Input />
            <Editable.Preview />
          </Editable.Area>
          <Editable.Control>
            <Editable.EditTrigger>编辑</Editable.EditTrigger>
            <Editable.SubmitTrigger>保存</Editable.SubmitTrigger>
            <Editable.CancelTrigger>取消</Editable.CancelTrigger>
          </Editable.Control>
        </Editable>
        <output className="text-sm text-ink-dim">当前值：{value || '空'}</output>
      </StorySection>
    )
  },
} satisfies Story

export const Textarea = {
  name: '多行',
  render: (args) => (
    <StorySection description="Input asChild textarea 多行编辑（autoResize 随内容长高）">
      <Editable {...args} defaultValue="多行简介：第一行" autoResize>
        <Editable.Label>简介</Editable.Label>
        <Editable.Area>
          <Editable.Input asChild>
            <textarea rows={3} />
          </Editable.Input>
          <Editable.Preview />
        </Editable.Area>
        <Editable.Control>
          <Editable.EditTrigger>编辑</Editable.EditTrigger>
          <Editable.SubmitTrigger>保存</Editable.SubmitTrigger>
          <Editable.CancelTrigger>取消</Editable.CancelTrigger>
        </Editable.Control>
      </Editable>
    </StorySection>
  ),
} satisfies Story

export const States = {
  name: '状态',
  render: (args) => (
    <StorySection description="整机 disabled / invalid">
      <Editable {...args} defaultValue="点击编辑" disabled>
        <Editable.Label>昵称（禁用）</Editable.Label>
        <Editable.Area>
          <Editable.Input />
          <Editable.Preview />
        </Editable.Area>
      </Editable>
      <Editable {...args} defaultValue="点击编辑" invalid>
        <Editable.Label>昵称（无效）</Editable.Label>
        <Editable.Area>
          <Editable.Input />
          <Editable.Preview />
        </Editable.Area>
      </Editable>
    </StorySection>
  ),
} satisfies Story
