import { expect, within } from 'storybook/test'

import { progressRecipe } from '@yaniverse/design/recipes'

import { Progress } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'
import { getKeys } from '#/stories/utils.ts'

import CircleBasicExample from './examples/circle-basic.tsx'
import CircleIndeterminateExample from './examples/circle-indeterminate.tsx'
import CircleIntentsExample from './examples/circle-intents.tsx'
import CircleMinMaxExample from './examples/circle-min-max.tsx'
import CircleSizesExample from './examples/circle-sizes.tsx'
import CircleWithLabelExample from './examples/circle-with-label.tsx'

const intentOptions = getKeys(progressRecipe.variants.intent)
const sizeOptions = getKeys(progressRecipe.variants.size)

const meta = preview.meta({
  title: 'Components/Ui/Progress/Circular',
  component: Progress,
})

export const Basic = meta.story({
  args: { value: 42 },
  render: CircleBasicExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // zag 把 progressbarProps 铺在 Track/Circle 主件上（connect 实证），role 元素即 circle 自身——经画布域断言
    const circles = canvasElement.querySelectorAll('[data-scope="progress"][data-part="circle"]')
    await expect(circles.length).toBe(1)
    await expect(canvas.queryByText('42%')).not.toBeNull()
  },
})
export const Sizes = meta.story({
  render: CircleSizesExample,
  play: async ({ canvasElement }) => {
    const circles = canvasElement.querySelectorAll('[data-scope="progress"][data-part="circle"]')
    await expect(circles.length).toBe(sizeOptions.length)
  },
})
export const Intents = meta.story({
  render: CircleIntentsExample,
  play: async ({ canvasElement }) => {
    const ranges = canvasElement.querySelectorAll('[data-scope="progress"][data-part="circle-range"]')
    await expect(ranges.length).toBe(intentOptions.length)
  },
})
export const MinMax = meta.story({
  args: { max: 30, min: 10, value: 20 },
  render: CircleMinMaxExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const root = canvas.getByRole('progressbar')
    await expect(root).toHaveAttribute('aria-valuemin', '10')
    await expect(root).toHaveAttribute('aria-valuemax', '30')
    await expect(root).toHaveAttribute('aria-valuenow', '20')
  },
})
export const Indeterminate = meta.story({
  args: { value: null },
  render: CircleIndeterminateExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const root = canvas.getByRole('progressbar')
    await expect(root).toHaveAttribute('data-state', 'indeterminate')
    const range = root.querySelector('[data-scope="progress"][data-part="circle-range"]')
    await expect(range).not.toBeNull()
  },
})
export const WithLabel = meta.story({ render: CircleWithLabelExample })
