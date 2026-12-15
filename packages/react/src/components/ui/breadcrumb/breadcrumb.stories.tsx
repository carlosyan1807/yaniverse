import { expect, userEvent, within } from 'storybook/test'

import { Breadcrumb } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import AppearancesExample from './examples/appearances.tsx'
import BasicExample from './examples/basic.tsx'
import EllipsisExample from './examples/ellipsis.tsx'
import ItemsExample from './examples/items.tsx'
import TranslationsExample from './examples/translations.tsx'
import VariantsExample from './examples/variants.tsx'

const meta = preview.meta({
  component: Breadcrumb,
})

export const Basic = meta.story({
  render: BasicExample,
  play: async ({ canvasElement }) => {
    const current = canvasElement.querySelector('[aria-current="page"]')
    await expect(current).toBeInTheDocument()
    await expect(current).toHaveAttribute('data-current')
    await expect(current).toHaveTextContent('当前页面')
  },
})
export const Items = meta.story({
  render: ItemsExample,
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('[data-breadcrumb-item]')
    await expect(items).toHaveLength(3)
    await expect(canvasElement.querySelector('[aria-current="page"]')).toHaveTextContent('当前页面')
  },
})
export const Variants = meta.story({ render: VariantsExample })
export const Appearances = meta.story({
  render: AppearancesExample,
  play: async ({ canvasElement }) => {
    // 完全体自动包单层 List：两档各一条 list
    const lists = [...canvasElement.querySelectorAll('[data-breadcrumb-list]')]
    await expect(lists).toHaveLength(2)
    const [separate, united] = lists
    // separate：chrome 在每项上（项带 bg-ui），list 透明
    await expect(separate?.className).not.toMatch(/bg-ui/)
    const separateItem = separate?.querySelector('[data-breadcrumb-item]')
    await expect(separateItem?.className).toMatch(/bg-ui/)
    // united：chrome 落 list 壳（壳带 bg-ui），项拍平成员态（无底色类）
    await expect(united?.className).toMatch(/bg-ui/)
    const unitedItems = [...(united?.querySelectorAll('[data-breadcrumb-item]') ?? [])]
    await expect(unitedItems.length).toBeGreaterThan(0)
    for (const item of unitedItems) {
      await expect((item as HTMLElement).className).not.toMatch(/bg-ui/)
    }
  },
})
export const Ellipsis = meta.story({
  render: EllipsisExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const trigger = canvas.getByRole('button', { name: '更多导航' })
    await expect(trigger).toBeInTheDocument()
    await userEvent.click(trigger)
    // Menu.Content 经 Portal 挂 document.body，不在 canvas 内
    const body = within(canvasElement.ownerDocument.body)
    const item = await body.findByText('属性')
    await expect(item).toBeInTheDocument()
  },
})
export const Translations = meta.story({
  render: TranslationsExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('navigation', { name: '导航路径' })).toBeInTheDocument()
    await expect(canvas.getByRole('button', { name: '更多' })).toBeInTheDocument()
  },
})
