import { useState } from 'react'

import type { ImageCropperProps } from '@yaniverse/react/components'
import { Button } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'

import { Cropper } from './shared.tsx'

export default function Example(props: ImageCropperProps) {
  const [zoom, setZoom] = useState(1)

  return (
    <>
      <StoryRow>
        <Button variant="subtle" intent="neutral" onClick={() => setZoom((z) => z - 0.1)}>
          缩小
        </Button>
        <output className="text-sm text-ink-dim">{zoom.toFixed(1)}x</output>
        <Button variant="subtle" intent="neutral" onClick={() => setZoom((z) => z + 0.1)}>
          放大
        </Button>
      </StoryRow>
      <Cropper {...props} zoom={zoom} onZoomChange={(details) => setZoom(details.zoom)} minZoom={0.5} maxZoom={2} />
    </>
  )
}
