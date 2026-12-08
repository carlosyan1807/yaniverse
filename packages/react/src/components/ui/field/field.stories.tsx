import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'

import { Field } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'

const meta = {
  component: Field,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Field>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  render: (args) => (
    <Field
      {...args}
      className="w-64"
      label={
        <>
          邮箱
          <Field.RequiredIndicator>*</Field.RequiredIndicator>
        </>
      }
      hint="我们不会公开你的邮箱"
      error="邮箱格式不正确">
      <Field.Input placeholder="you@example.com" />
    </Field>
  ),
} satisfies Story

export const Horizontal = {
  name: '横版（recipe 根自闭环）',
  render: (args) => (
    <StorySection description="横版两例：有 label / 无标签也钉第二列（控件一律第二列）" className="w-96">
      <Field {...args} orientation="horizontal" label="邮箱" hint="我们不会公开你的邮箱" error="邮箱格式不正确">
        <Field.Input placeholder="you@example.com" />
      </Field>
      <Field {...args} orientation="horizontal">
        <Field.Input placeholder="无标签也钉第二列" aria-label="无标签输入" />
      </Field>
    </StorySection>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // 横版定位收进 recipe 根：有无 label，控件一律第二列
    for (const placeholder of ['you@example.com', '无标签也钉第二列']) {
      // 作用对象 = field root 的直系子（recipe 的 *:not(label) 选择器语义）；input 组件根是隔层孙元素
      const fieldRoot = canvas
        .getByPlaceholderText(placeholder)
        .closest('[data-scope="field"][data-part="root"]') as HTMLElement
      const targets = Array.from(fieldRoot.children).filter(
        (child) => !(child.getAttribute('data-scope') === 'field' && child.getAttribute('data-part') === 'label'),
      )
      await expect(targets.length).toBeGreaterThan(0)
      for (const target of targets) {
        await expect(getComputedStyle(target).gridColumnStart).toBe('2')
      }
    }
  },
} satisfies Story
