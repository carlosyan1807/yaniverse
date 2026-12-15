import { useState } from 'react'

import type { ImageCropperProps } from '@yaniverse/react/components'
import { Button } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'

import { Cropper } from './shared.tsx'

const aspects = [
  { label: '16:9', value: 16 / 9 },
  { label: '1:1', value: 1 },
  { label: '9:16', value: 9 / 16 },
]

export default function Example(props: ImageCropperProps) {
  const [aspectRatio, setAspectRatio] = useState(16 / 9)

  return (
    <>
      <StoryRow>
        {aspects.map((aspect) => (
          <Button
            key={aspect.label}
            variant={aspectRatio === aspect.value ? 'solid' : 'subtle'}
            intent="neutral"
            onClick={() => setAspectRatio(aspect.value)}>
            {aspect.label}
          </Button>
        ))}
      </StoryRow>
      <Cropper {...props} aspectRatio={aspectRatio} />
    </>
  )
}
