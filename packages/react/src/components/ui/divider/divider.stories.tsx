import { expect, within } from 'storybook/test'

import { Divider } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import AriaSeparatorExample from './examples/aria-separator.tsx'
import BasicExample from './examples/basic.tsx'
import VariantsExample from './examples/variants.tsx'
import VerticalExample from './examples/vertical.tsx'
import WithContentExample from './examples/with-content.tsx'

const meta = preview.meta({
  component: Divider,
  parameters: { layout: 'padded' },
})

export const Basic = meta.story({ render: BasicExample })
export const Variants = meta.story({ render: VariantsExample })
export const Vertical = meta.story({ render: VerticalExample })
export const WithContent = meta.story({ render: WithContentExample })
export const AriaSeparator = meta.story({
  render: AriaSeparatorExample,
  play: async ({ canvasElement }) => {
    const separator = within(canvasElement).getByRole('separator')
    await expect(separator).toHaveAttribute('aria-orientation', 'horizontal')
  },
})
