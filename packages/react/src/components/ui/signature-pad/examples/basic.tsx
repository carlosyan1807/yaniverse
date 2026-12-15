import type { SignaturePadProps } from '@yaniverse/react/components'
import { IconX, SignaturePad } from '@yaniverse/react/components'

export default function Example(props: SignaturePadProps) {
  return (
    <SignaturePad {...props}>
      <SignaturePad.Label>请签名</SignaturePad.Label>
      <SignaturePad.Control className="h-48 w-96">
        <SignaturePad.Segment />
        <SignaturePad.ClearTrigger aria-label="清除">
          <IconX />
        </SignaturePad.ClearTrigger>
        <SignaturePad.Guide />
      </SignaturePad.Control>
    </SignaturePad>
  )
}
