import { RatingGroup } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import ControlledExample from './examples/controlled.tsx'
import DisabledExample from './examples/disabled.tsx'
import HalfRatingExample from './examples/half-rating.tsx'

const meta = preview.meta({
  component: RatingGroup,
})

export const Basic = meta.story({ render: BasicExample })
export const Controlled = meta.story({ render: ControlledExample })
export const HalfRating = meta.story({ render: HalfRatingExample })
export const Disabled = meta.story({ render: DisabledExample })
