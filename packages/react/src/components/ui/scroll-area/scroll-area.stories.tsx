import { ScrollArea } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import AutoHideExample from './examples/auto-hide.tsx'
import BasicExample from './examples/basic.tsx'
import BothExample from './examples/both.tsx'
import GapExample from './examples/gap.tsx'
import GutterExample from './examples/gutter.tsx'
import NativeExample from './examples/native.tsx'
import OffsetExample from './examples/offset.tsx'
import ShadowExample from './examples/shadow.tsx'
import ThicknessExample from './examples/thickness.tsx'

const meta = preview.meta({
  component: ScrollArea,
})

export const Basic = meta.story({ render: BasicExample })
export const Both = meta.story({ render: BothExample })
export const AutoHide = meta.story({ render: AutoHideExample })
export const Thickness = meta.story({ render: ThicknessExample })
export const Native = meta.story({ render: NativeExample })
export const Offset = meta.story({ render: OffsetExample, parameters: { layout: 'padded' } })
export const Gutter = meta.story({ render: GutterExample })
export const Gap = meta.story({ render: GapExample })
export const Shadow = meta.story({ render: ShadowExample })
