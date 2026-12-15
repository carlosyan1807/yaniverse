import { expect } from 'storybook/test'

import { Skeleton } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import AriaHiddenExample from './examples/aria-hidden.tsx'
import AriaOverrideExample from './examples/aria-override.tsx'
import BasicExample from './examples/basic.tsx'
import CardPlaceholderExample from './examples/card-placeholder.tsx'
import ShapesExample from './examples/shapes.tsx'

const meta = preview.meta({
  component: Skeleton,
  args: { className: 'h-4 w-40' },
})

export const Basic = meta.story({ render: BasicExample })
export const Shapes = meta.story({ render: ShapesExample })
export const CardPlaceholder = meta.story({ render: CardPlaceholderExample })
export const AriaHidden = meta.story({
  render: AriaHiddenExample,
  play: async ({ canvasElement }) => {
    const skeleton = canvasElement.querySelector('[aria-hidden="true"]')
    await expect(skeleton).not.toBeNull()
  },
})
export const AriaOverride = meta.story({
  render: AriaOverrideExample,
  args: { 'aria-hidden': false },
  play: async ({ canvasElement }) => {
    const el = canvasElement.querySelector('[aria-hidden]')
    await expect(el).toHaveAttribute('aria-hidden', 'false')
  },
})
