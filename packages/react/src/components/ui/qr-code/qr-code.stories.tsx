import { QrCode } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import ControlledExample from './examples/controlled.tsx'
import DownloadExample from './examples/download.tsx'
import OverlayExample from './examples/overlay.tsx'

const meta = preview.meta({
  component: QrCode,
})

export const Basic = meta.story({ render: BasicExample })
export const Overlay = meta.story({ render: OverlayExample })
export const Download = meta.story({ render: DownloadExample })
export const Controlled = meta.story({ render: ControlledExample })
