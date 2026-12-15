import { useState } from 'react'

import type { ImageCropperProps } from '@yaniverse/react/components'
import { Button } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'

import { Cropper } from './shared.tsx'

export default function Example(props: ImageCropperProps) {
  const [rotation, setRotation] = useState(0)
  const [flip, setFlip] = useState({ horizontal: false, vertical: false })

  return (
    <>
      <StoryRow>
        <Button variant="subtle" intent="neutral" onClick={() => setRotation((r) => r - 90)}>
          左转
        </Button>
        <Button variant="subtle" intent="neutral" onClick={() => setRotation((r) => r + 90)}>
          右转
        </Button>
        <Button
          variant={flip.horizontal ? 'solid' : 'subtle'}
          intent="neutral"
          onClick={() => setFlip((f) => ({ ...f, horizontal: !f.horizontal }))}>
          水平翻转
        </Button>
        <Button
          variant={flip.vertical ? 'solid' : 'subtle'}
          intent="neutral"
          onClick={() => setFlip((f) => ({ ...f, vertical: !f.vertical }))}>
          垂直翻转
        </Button>
      </StoryRow>
      <Cropper
        {...props}
        rotation={rotation}
        onRotationChange={(details) => setRotation(details.rotation)}
        flip={flip}
        onFlipChange={(details) => setFlip(details.flip)}
      />
      <output className="text-sm text-ink-dim">
        {rotation}° / {flip.horizontal ? '水平' : ''} {flip.vertical ? '垂直' : ''}
      </output>
    </>
  )
}
