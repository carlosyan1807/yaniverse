import { SignaturePad } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import ControlledExample from './examples/controlled.tsx'
import ImagePreviewExample from './examples/image-preview.tsx'

const meta = preview.meta({
  component: SignaturePad,
})

export const Basic = meta.story({ render: BasicExample })
/**
 * value（paths）需应用层受控接线：机器内 HiddenInput 特例未做，表单提交走受控 paths。
 */
export const Controlled = meta.story({ render: ControlledExample })
export const ImagePreview = meta.story({ render: ImagePreviewExample })
