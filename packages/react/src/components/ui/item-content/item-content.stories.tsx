import { expect } from 'storybook/test'

import { ItemContent } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import PartFallbackExample from './examples/part-fallback.tsx'
import SizesExample from './examples/sizes.tsx'
import TitleOnlyExample from './examples/title-only.tsx'
import WithGuttersExample from './examples/with-gutters.tsx'
import WithPartsExample from './examples/with-parts.tsx'

const meta = preview.meta({
  component: ItemContent,
  args: { children: '复制选中内容', description: '将当前选择写入剪贴板' },
})

export const Basic = meta.story({ render: BasicExample })
export const WithParts = meta.story({ render: WithPartsExample })
export const WithGutters = meta.story({ render: WithGuttersExample })
export const TitleOnly = meta.story({ render: TitleOnlyExample, args: { description: undefined } })
export const Sizes = meta.story({ render: SizesExample })
export const PartFallback = meta.story({
  render: PartFallbackExample,
  args: { description: undefined },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-item-content-before]')).toBeNull()
    await expect(canvasElement.querySelector('[data-item-content-leading]')).toBeNull()
    await expect(canvasElement.querySelector('[data-item-content-trailing]')).toBeNull()
    await expect(canvasElement.querySelector('[data-item-content-after]')).toBeNull()
    await expect(canvasElement.querySelector('[data-item-content-content]')).not.toBeNull()
    // description 渲染为 p（描述文本语义）
    await expect(canvasElement.querySelector('p[data-item-content-description]')).toBeNull()
  },
})
