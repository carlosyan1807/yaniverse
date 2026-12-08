import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { DateInput, DateInputSegmentContext, parseDate } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'

const meta = {
  component: DateInput,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof DateInput>

export default meta
type Story = StoryObj<typeof meta>

/**
 * 段经 `DateInputSegmentContext` 逐段渲染（`Segment` 的 `segment` prop 必填）——
 * 空 `SegmentGroup` 渲染不出任何东西。
 */
export const Default = {
  name: '基础用法',
  render: (args) => (
    <DateInput defaultValue={[parseDate('2026-09-22')]} {...args}>
      <DateInput.Label>日期</DateInput.Label>
      <DateInput.Control>
        <DateInput.SegmentGroup>
          <DateInputSegmentContext>{(segment) => <DateInput.Segment segment={segment} />}</DateInputSegmentContext>
        </DateInput.SegmentGroup>
      </DateInput.Control>
    </DateInput>
  ),
} satisfies Story

export const Controlled = {
  name: '受控',
  render: (args) => {
    const [value, setValue] = useState([parseDate('2026-09-22')])
    return (
      <StorySection description="value + onValueChange 外部持有日期数组">
        <DateInput {...args} value={value} onValueChange={(details) => setValue(details.value)}>
          <DateInput.Label>日期</DateInput.Label>
          <DateInput.Control>
            <DateInput.SegmentGroup>
              <DateInputSegmentContext>{(segment) => <DateInput.Segment segment={segment} />}</DateInputSegmentContext>
            </DateInput.SegmentGroup>
          </DateInput.Control>
        </DateInput>
        <output className="text-sm text-ink-dim">当前值：{value.map(String).join('、') || '无'}</output>
      </StorySection>
    )
  },
} satisfies Story

export const States = {
  name: '状态',
  render: (args) => (
    <StorySection description="整机 disabled / readOnly">
      <DateInput {...args} defaultValue={[parseDate('2026-09-22')]} disabled>
        <DateInput.Label>日期（禁用）</DateInput.Label>
        <DateInput.Control>
          <DateInput.SegmentGroup>
            <DateInputSegmentContext>{(segment) => <DateInput.Segment segment={segment} />}</DateInputSegmentContext>
          </DateInput.SegmentGroup>
        </DateInput.Control>
      </DateInput>
      <DateInput {...args} defaultValue={[parseDate('2026-09-22')]} readOnly>
        <DateInput.Label>日期（只读）</DateInput.Label>
        <DateInput.Control>
          <DateInput.SegmentGroup>
            <DateInputSegmentContext>{(segment) => <DateInput.Segment segment={segment} />}</DateInputSegmentContext>
          </DateInput.SegmentGroup>
        </DateInput.Control>
      </DateInput>
    </StorySection>
  ),
} satisfies Story
