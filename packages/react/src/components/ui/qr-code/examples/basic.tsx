import type { QrCodeProps } from '@yaniverse/react/components'
import { QrCode } from '@yaniverse/react/components'

const firstUrl = 'https://yaniverse.dev'

export default function Example(props: QrCodeProps) {
  return (
    <QrCode {...props} defaultValue={firstUrl}>
      <QrCode.Frame>
        <QrCode.Pattern />
      </QrCode.Frame>
    </QrCode>
  )
}
