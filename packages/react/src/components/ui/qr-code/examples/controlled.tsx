import { useState } from 'react'

import type { QrCodeProps } from '@yaniverse/react/components'
import { Button, QrCode } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'

const firstUrl = 'https://yaniverse.dev'
const secondUrl = 'https://ark-ui.com'

export default function Example(props: QrCodeProps) {
  const [value, setValue] = useState(firstUrl)
  return (
    <>
      <QrCode {...props} value={value} onValueChange={(details) => setValue(details.value)}>
        <QrCode.Frame>
          <QrCode.Pattern />
        </QrCode.Frame>
      </QrCode>
      <StoryRow>
        <Button variant="subtle" intent="neutral" onClick={() => setValue(firstUrl)}>
          地址一
        </Button>
        <Button variant="subtle" intent="neutral" onClick={() => setValue(secondUrl)}>
          地址二
        </Button>
      </StoryRow>
      <output className="text-sm text-ink-dim">当前值：{value}</output>
    </>
  )
}
