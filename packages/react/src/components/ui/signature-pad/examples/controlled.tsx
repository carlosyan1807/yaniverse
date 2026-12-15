import { useState } from 'react'

import type { SignaturePadProps } from '@yaniverse/react/components'
import { Button, IconX, SignaturePad } from '@yaniverse/react/components'

export default function Example(props: SignaturePadProps) {
  const [paths, setPaths] = useState<string[]>([])
  return (
    <>
      <SignaturePad {...props} paths={paths} onDraw={(details) => setPaths(details.paths)}>
        <SignaturePad.Label>请签名</SignaturePad.Label>
        <SignaturePad.Control className="h-48 w-96">
          <SignaturePad.Segment />
          <SignaturePad.ClearTrigger aria-label="清除">
            <IconX />
          </SignaturePad.ClearTrigger>
          <SignaturePad.Guide />
        </SignaturePad.Control>
      </SignaturePad>
      <Button variant="subtle" intent="neutral" onClick={() => setPaths([])}>
        清空（{paths.length} 笔）
      </Button>
    </>
  )
}
