import { SegmentGroup } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import AxesExample from './examples/axes.tsx'
import BasicExample from './examples/basic.tsx'
import CustomIndicatorExample from './examples/custom-indicator.tsx'
import IndicatorFitExample from './examples/indicator-fit.tsx'
import VerticalExample from './examples/vertical.tsx'
import WithIconExample from './examples/with-icon.tsx'
import WithLabelExample from './examples/with-label.tsx'

const meta = preview.meta({
  component: SegmentGroup,
})

export const Basic = meta.story({ render: BasicExample })
export const WithIcon = meta.story({ render: WithIconExample })
export const WithLabel = meta.story({ render: WithLabelExample })
export const IndicatorFit = meta.story({ render: IndicatorFitExample, parameters: { layout: 'padded' } })
export const CustomIndicator = meta.story({ render: CustomIndicatorExample, parameters: { layout: 'padded' } })
export const Axes = meta.story({ render: AxesExample, parameters: { layout: 'padded' } })
export const Vertical = meta.story({ args: { orientation: 'vertical' as const }, render: VerticalExample })
