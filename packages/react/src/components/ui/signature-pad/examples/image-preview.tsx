import { useState } from 'react'

import type { SignaturePadProps } from '@yaniverse/react/components'
import { IconX, SignaturePad } from '@yaniverse/react/components'

export default function Example(props: SignaturePadProps) {
  const [imageUrl, setImageUrl] = useState('')
  return (
    <>
      <SignaturePad
        {...props}
        onDrawEnd={(details) => {
          details.getDataUrl('image/png').then((url) => setImageUrl(url))
        }}>
        <SignaturePad.Label>请签名</SignaturePad.Label>
        <SignaturePad.Control className="h-48 w-96">
          <SignaturePad.Segment />
          <SignaturePad.ClearTrigger aria-label="清除">
            <IconX />
          </SignaturePad.ClearTrigger>
          <SignaturePad.Guide />
        </SignaturePad.Control>
      </SignaturePad>
      {imageUrl ? <img src={imageUrl} alt="签名落图" className="h-24 border border-seam" /> : null}
    </>
  )
}
