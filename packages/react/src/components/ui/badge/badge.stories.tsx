import { expect, within } from 'storybook/test'

import { Badge } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BareExample from './examples/bare.tsx'
import BasicExample from './examples/basic.tsx'
import DotExample from './examples/dot.tsx'
import ForcedDotExample from './examples/forced-dot.tsx'
import HiddenExample from './examples/hidden.tsx'
import InlineInChipExample from './examples/inline-in-chip.tsx'
import PlacementsExample from './examples/placements.tsx'
import VariantsExample from './examples/variants.tsx'

const meta = preview.meta({
  component: Badge,
})

export const Basic = meta.story({ render: BasicExample })
/** variant × intent 全矩阵（Anchor 统配）：行 = variant 键序，格内文本 = intent 名。 */
export const Variants = meta.story({ render: VariantsExample })
export const Dot = meta.story({ render: DotExample })
export const ForcedDot = meta.story({ render: ForcedDotExample })
export const Bare = meta.story({ render: BareExample })
export const InlineInChip = meta.story({ render: InlineInChipExample })
export const Placements = meta.story({ render: PlacementsExample })
export const Hidden = meta.story({
  render: HiddenExample,
  play: async ({ canvasElement }) => {
    const status = within(canvasElement).getByRole('status')
    await expect(status).toHaveAttribute('data-visible', 'false')
  },
})
