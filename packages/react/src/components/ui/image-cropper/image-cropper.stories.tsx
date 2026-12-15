import { ImageCropper } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import AspectRatioExample from './examples/aspect-ratio.tsx'
import BasicExample from './examples/basic.tsx'
import CircleCropExample from './examples/circle-crop.tsx'
import ControlledZoomExample from './examples/controlled-zoom.tsx'
import EventsExample from './examples/events.tsx'
import TransformExample from './examples/transform.tsx'

const meta = preview.meta({
  component: ImageCropper,
  parameters: { layout: 'padded' },
})

export const Basic = meta.story({ render: BasicExample })
export const AspectRatio = meta.story({ render: AspectRatioExample })
export const CircleCrop = meta.story({ render: CircleCropExample })
export const ControlledZoom = meta.story({ render: ControlledZoomExample })
export const Transform = meta.story({ render: TransformExample })
export const Events = meta.story({ render: EventsExample })
