import { expect } from 'storybook/test'

import { Kbd } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import AppearancesExample from './examples/appearances.tsx'
import AriaExample from './examples/aria.tsx'
import BasicExample from './examples/basic.tsx'
import CompositionExample from './examples/composition.tsx'
import GroupExample from './examples/group.tsx'
import InputModesExample from './examples/input-modes.tsx'
import ManualSeparatorExample from './examples/manual-separator.tsx'
import PlatformExample from './examples/platform.tsx'
import SampleOutputExample from './examples/sample-output.tsx'
import SizesExample from './examples/sizes.tsx'
import VariantsExample from './examples/variants.tsx'

const meta = preview.meta({
  component: Kbd,
  args: { children: 'mod' },
})

export const Basic = meta.story({ render: BasicExample })
export const InputModes = meta.story({ render: InputModesExample })
export const Variants = meta.story({ render: VariantsExample })
export const Sizes = meta.story({ render: SizesExample })
export const Appearances = meta.story({ render: AppearancesExample })
export const Group = meta.story({ render: GroupExample })
export const ManualSeparator = meta.story({ render: ManualSeparatorExample })
export const Composition = meta.story({ render: CompositionExample })
export const SampleOutput = meta.story({ render: SampleOutputExample })
export const Platform = meta.story({ render: PlatformExample })
export const Aria = meta.story({
  render: AriaExample,
  play: async ({ canvasElement }) => {
    // 纯 kbd：无 role 改写；展开由内层 abbr[title] 承载（Default 为裸串 'mod'，恒有展开）
    const el = canvasElement.querySelector('kbd')
    await expect(el).not.toBeNull()
    await expect(el?.getAttribute('role')).toBeNull()
    const abbr = el?.querySelector('abbr[title]')
    await expect(abbr?.getAttribute('title')?.length).toBeGreaterThan(0)
  },
})
