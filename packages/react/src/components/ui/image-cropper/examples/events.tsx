import { useState } from 'react'

import type { ImageCropperProps } from '@yaniverse/react/components'

import { Cropper } from './shared.tsx'

export default function Example(props: ImageCropperProps) {
  const [crop, setCrop] = useState({ x: 0, y: 0, width: 0, height: 0 })
  const [zoom, setZoom] = useState(1)

  return (
    <>
      <Cropper
        {...props}
        onCropChange={(details) => setCrop(details.crop)}
        onZoomChange={(details) => setZoom(details.zoom)}
      />
      <output className="text-sm text-ink-dim">
        缩放 {zoom.toFixed(2)}x / 选区 {Math.round(crop.x)},{Math.round(crop.y)} {Math.round(crop.width)}×
        {Math.round(crop.height)}
      </output>
    </>
  )
}
