import type { QrCodeProps } from '@yaniverse/react/components'
import { QrCode } from '@yaniverse/react/components'

const firstUrl = 'https://yaniverse.dev'

export default function Example(props: QrCodeProps) {
  return (
    <QrCode {...props} defaultValue={firstUrl} encoding={{ ecc: 'H' }}>
      <QrCode.Frame>
        <QrCode.Pattern />
      </QrCode.Frame>
      <QrCode.Overlay>
        <span className="flex size-8 items-center justify-center rounded bg-primary font-bold text-white">Y</span>
      </QrCode.Overlay>
    </QrCode>
  )
}
