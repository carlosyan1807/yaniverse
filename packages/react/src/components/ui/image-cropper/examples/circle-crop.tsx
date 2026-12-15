import type { ImageCropperProps } from '@yaniverse/react/components'

import { Cropper } from './shared.tsx'

export default function Example(props: ImageCropperProps) {
  return <Cropper {...props} cropShape="circle" />
}
