import { FileUpload } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import ConstraintsExample from './examples/constraints.tsx'
import DropzoneExample from './examples/dropzone.tsx'
import InitialFilesExample from './examples/initial-files.tsx'

const meta = preview.meta({
  component: FileUpload,
})

export const Basic = meta.story({ render: BasicExample })
export const InitialFiles = meta.story({ render: InitialFilesExample })
export const Dropzone = meta.story({ render: DropzoneExample })
export const Constraints = meta.story({ render: ConstraintsExample })
