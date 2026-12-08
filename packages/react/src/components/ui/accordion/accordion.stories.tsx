import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { Accordion } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'

const meta = {
  component: Accordion,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Accordion>

export default meta
type Story = StoryObj<typeof meta>

const items = [
  { value: 'a', title: '第一节标题', content: '第一节正文内容' },
  { value: 'b', title: '第二节标题', content: '第二节正文内容' },
]

export const Default = {
  name: '基础用法',
  render: (args) => (
    <Accordion {...args} defaultValue={['a']} className="w-96">
      {items.map((item) => (
        <Accordion.Item key={item.value} value={item.value}>
          <Accordion.ItemTrigger>
            {item.title}
            <Accordion.ItemIndicator>▾</Accordion.ItemIndicator>
          </Accordion.ItemTrigger>
          <Accordion.ItemContent className="px-3 pb-3">{item.content}</Accordion.ItemContent>
        </Accordion.Item>
      ))}
    </Accordion>
  ),
} satisfies Story

export const Controlled = {
  name: '受控',
  render: (args) => {
    const [value, setValue] = useState<string[]>(['a'])
    return (
      <StorySection description="value + onValueChange 外部持有展开态">
        <Accordion {...args} value={value} onValueChange={(details) => setValue(details.value)} className="w-96">
          {items.map((item) => (
            <Accordion.Item key={item.value} value={item.value}>
              <Accordion.ItemTrigger>
                {item.title}
                <Accordion.ItemIndicator>▾</Accordion.ItemIndicator>
              </Accordion.ItemTrigger>
              <Accordion.ItemContent className="px-3 pb-3">{item.content}</Accordion.ItemContent>
            </Accordion.Item>
          ))}
        </Accordion>
        <output className="text-sm text-ink-dim">当前值：{value.join('、') || '无'}</output>
      </StorySection>
    )
  },
} satisfies Story

export const Multiple = {
  name: '多开与全收',
  render: (args) => (
    <StorySection description="缺省单开（必留一项）/ multiple 多开 / collapsible 允许全收">
      <Accordion {...args} defaultValue={['a']} className="w-96">
        {items.map((item) => (
          <Accordion.Item key={item.value} value={item.value}>
            <Accordion.ItemTrigger>
              {item.title}
              <Accordion.ItemIndicator>▾</Accordion.ItemIndicator>
            </Accordion.ItemTrigger>
            <Accordion.ItemContent className="px-3 pb-3">{item.content}</Accordion.ItemContent>
          </Accordion.Item>
        ))}
      </Accordion>
      <Accordion {...args} defaultValue={['a']} multiple className="w-96">
        {items.map((item) => (
          <Accordion.Item key={item.value} value={item.value}>
            <Accordion.ItemTrigger>
              {item.title}
              <Accordion.ItemIndicator>▾</Accordion.ItemIndicator>
            </Accordion.ItemTrigger>
            <Accordion.ItemContent className="px-3 pb-3">{item.content}</Accordion.ItemContent>
          </Accordion.Item>
        ))}
      </Accordion>
      <Accordion {...args} defaultValue={['a']} collapsible className="w-96">
        {items.map((item) => (
          <Accordion.Item key={item.value} value={item.value}>
            <Accordion.ItemTrigger>
              {item.title}
              <Accordion.ItemIndicator>▾</Accordion.ItemIndicator>
            </Accordion.ItemTrigger>
            <Accordion.ItemContent className="px-3 pb-3">{item.content}</Accordion.ItemContent>
          </Accordion.Item>
        ))}
      </Accordion>
    </StorySection>
  ),
} satisfies Story

export const Disabled = {
  name: '禁用态',
  render: (args) => (
    <StorySection description="整组禁用 / 单项禁用">
      <Accordion {...args} defaultValue={['a']} disabled className="w-96">
        {items.map((item) => (
          <Accordion.Item key={item.value} value={item.value}>
            <Accordion.ItemTrigger>
              {item.title}
              <Accordion.ItemIndicator>▾</Accordion.ItemIndicator>
            </Accordion.ItemTrigger>
            <Accordion.ItemContent className="px-3 pb-3">{item.content}</Accordion.ItemContent>
          </Accordion.Item>
        ))}
      </Accordion>
      <Accordion {...args} defaultValue={['a']} className="w-96">
        {items.map((item, i) => (
          <Accordion.Item key={item.value} value={item.value} disabled={i === 1}>
            <Accordion.ItemTrigger>
              {item.title}
              <Accordion.ItemIndicator>▾</Accordion.ItemIndicator>
            </Accordion.ItemTrigger>
            <Accordion.ItemContent className="px-3 pb-3">{item.content}</Accordion.ItemContent>
          </Accordion.Item>
        ))}
      </Accordion>
    </StorySection>
  ),
} satisfies Story

export const FullWidth = {
  name: '占宽',
  render: (args) => (
    <StorySection description="fullWidth 开 / 关（关 = 贴内容宽）">
      <Accordion {...args} defaultValue={['a']} fullWidth className="w-96">
        {items.map((item) => (
          <Accordion.Item key={item.value} value={item.value}>
            <Accordion.ItemTrigger>
              {item.title}
              <Accordion.ItemIndicator>▾</Accordion.ItemIndicator>
            </Accordion.ItemTrigger>
            <Accordion.ItemContent className="px-3 pb-3">{item.content}</Accordion.ItemContent>
          </Accordion.Item>
        ))}
      </Accordion>
      <Accordion {...args} defaultValue={['a']} fullWidth={false}>
        {items.map((item) => (
          <Accordion.Item key={item.value} value={item.value}>
            <Accordion.ItemTrigger>
              {item.title}
              <Accordion.ItemIndicator>▾</Accordion.ItemIndicator>
            </Accordion.ItemTrigger>
            <Accordion.ItemContent className="px-3 pb-3">{item.content}</Accordion.ItemContent>
          </Accordion.Item>
        ))}
      </Accordion>
    </StorySection>
  ),
} satisfies Story
