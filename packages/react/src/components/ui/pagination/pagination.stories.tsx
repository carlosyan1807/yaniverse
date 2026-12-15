import { expect, userEvent, within } from 'storybook/test'

import { Pagination } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import ControlledExample from './examples/controlled.tsx'
import CustomSelectedExample from './examples/custom-selected.tsx'
import EllipsisExample from './examples/ellipsis.tsx'
import IconTriggersExample from './examples/icon-triggers.tsx'
import PageSizeExample from './examples/page-size.tsx'
import RoundedExample from './examples/rounded.tsx'
import SizeExample from './examples/size.tsx'
import VariantsExample from './examples/variants.tsx'

const meta = preview.meta({
  component: Pagination,
})

export const Basic = meta.story({
  render: BasicExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // 首页时上一页原生 disabled（机器态直通裸壳）；点下一页翻页不断
    const prev = canvas.getByText('上一页')
    await expect(prev).toBeDisabled()
    const next = canvas.getByText('下一页')
    await userEvent.click(next)
    await expect(prev).not.toBeDisabled()
    // 涟漪层随裸壳渲染（press-effect 自接线）
    await expect(next.closest('button')?.querySelector('[data-press-effect-root]')).not.toBeNull()
  },
})

/**
 * 图标触发器：纯图标内容（无障碍名走机器 translations 通道，无需消费方 aria-label），
 * 首页/末页双 chevron 同场。内容形态消费方自决（文案/图标/混合），裸壳零预设。
 */
export const IconTriggers = meta.story({
  render: IconTriggersExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // 首页态：首/上双键禁用（机器态），末/下可用；点末页直达尾页
    await expect(canvas.getByRole('button', { name: '首页' })).toBeDisabled()
    await userEvent.click(canvas.getByRole('button', { name: '末页' }))
    await expect(canvas.getByRole('button', { name: '末页' })).toBeDisabled()
    await expect(canvas.getByRole('button', { name: '首页' })).not.toBeDisabled()
  },
})
export const Variants = meta.story({ render: VariantsExample })
export const Rounded = meta.story({ render: RoundedExample })
export const Size = meta.story({ render: SizeExample })
export const Ellipsis = meta.story({
  render: EllipsisExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const dots = canvas.getAllByText('…')
    await expect(dots.length).toBeGreaterThan(0)
  },
})
export const Controlled = meta.story({
  render: ControlledExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('第 3 页')).toBeInTheDocument()
    await userEvent.click(canvas.getByText('下一页'))
    await expect(canvas.getByText('第 4 页')).toBeInTheDocument()
  },
})
export const PageSize = meta.story({
  render: PageSizeExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('共 10 页')).toBeInTheDocument()
    const select = canvas.getByRole('combobox') as HTMLSelectElement
    await userEvent.selectOptions(select, '20')
    await expect(canvas.getByText('共 5 页')).toBeInTheDocument()
  },
})
/**
 * 应用层自定义选中态：库只给缺省（intent 实底），exotic 经 `className` 直写
 * `data-selected:`（与缺省无属性 tie，干净叠加；调用方自理位——应用层想要
 * 什么选中态不可知，不在库内枚举）。此处加粗加描边，底色仍走缺省。
 */
export const CustomSelected = meta.story({
  render: CustomSelectedExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // 逃生口落地：自定义类随 host 拼接到合并元素（断言类名字符串在位即可，视觉目检）
    const first = canvas.getByText('1')
    await expect(first.closest('button')?.className).toContain('data-selected:font-bold')
  },
})
