import type { ImageCropperHandlePosition, ImageCropperProps } from '@yaniverse/react/components'
import { ImageCropper } from '@yaniverse/react/components'

const demoSrc = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800'

const handles: ImageCropperHandlePosition[] = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w']

export function Cropper(props: ImageCropperProps) {
  return (
    <ImageCropper {...props} className="w-[32rem]">
      <ImageCropper.Viewport className="h-72 w-full">
        <ImageCropper.Image src={demoSrc} alt="示例图片" />
        <ImageCropper.Selection>
          {handles.map((position) => (
            <ImageCropper.Handle key={position} position={position} />
          ))}
          <ImageCropper.Grid axis="horizontal" />
          <ImageCropper.Grid axis="vertical" />
        </ImageCropper.Selection>
      </ImageCropper.Viewport>
    </ImageCropper>
  )
}
