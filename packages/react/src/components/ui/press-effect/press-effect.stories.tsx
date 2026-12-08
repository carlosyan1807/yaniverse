import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'

import { PressEffect } from '#/components/index.ts'

const meta = {
  component: PressEffect,
  args: { effect: 'ripple' },
  render: (args) => (
    <button type="button" className="relative rounded-lg bg-primary px-6 py-3 font-medium text-on-primary">
      <PressEffect {...args} />
      按我
    </button>
  ),
} satisfies Meta<typeof PressEffect>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: 'Ripple（默认）',
} satisfies Story

export const Dim = {
  name: 'Dim 罩染',
  args: { effect: 'dim' },
} satisfies Story

export const Ring = {
  name: 'Ring 描边',
  args: { effect: 'ring' },
} satisfies Story

export const Bar = {
  name: 'Bar 触点线',
  args: { effect: 'bar' },
} satisfies Story

export const PressHold = {
  name: '按住保持（自接线证明）',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByRole('button')
    // 涟漪容器随触发器渲染（容器零接线）
    const root = button.querySelector('[data-press-effect-root]')
    await expect(root).not.toBeNull()
    const layer = root?.querySelector('[data-press-effect-layer]')
    await expect(layer).not.toBeNull()
    // 按住：driver 经 parentElement 自挂监听 → data-press 点亮（ref 链活着的证明）
    await userEvent.pointer([{ target: button, keys: '[MouseLeft>]' }])
    await expect(layer).toHaveAttribute('data-press', 'true')
    // 松手熄灭：完整序列须单次调用（user-event 按键状态不跨调用，裸 release 是空操作）；
    // 重复 down 为组件可容忍路径（连点 latest-wins）
    await userEvent.pointer([
      { target: button, keys: '[MouseLeft>]' },
      { target: button, keys: '[/MouseLeft]' },
    ])
    await waitFor(() => expect(layer).not.toHaveAttribute('data-press'))
  },
} satisfies Story
