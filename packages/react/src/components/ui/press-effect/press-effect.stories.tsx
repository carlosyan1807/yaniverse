import { expect, userEvent, waitFor, within } from 'storybook/test'

import { PressEffect } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BarExample from './examples/bar.tsx'
import BasicExample from './examples/basic.tsx'
import DimExample from './examples/dim.tsx'
import PressHoldExample from './examples/press-hold.tsx'
import RingExample from './examples/ring.tsx'

const meta = preview.meta({
  component: PressEffect,
  args: { effect: 'ripple' },
})

export const Basic = meta.story({ render: BasicExample })
export const Dim = meta.story({ render: DimExample, args: { effect: 'dim' } })
export const Ring = meta.story({ render: RingExample, args: { effect: 'ring' } })
export const Bar = meta.story({ render: BarExample, args: { effect: 'bar' } })
export const PressHold = meta.story({
  render: PressHoldExample,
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
})
