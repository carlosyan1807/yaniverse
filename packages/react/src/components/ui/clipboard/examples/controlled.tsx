import { useState } from 'react'

import type { ClipboardProps } from '@yaniverse/react/components'
import { Clipboard } from '@yaniverse/react/components'

import { IconCheck, IconCopy } from '#/components/icons/index.ts'

import { demoUrl } from './shared.ts'

export default function Example(props: ClipboardProps) {
  const [value, setValue] = useState(demoUrl)
  return (
    <>
      <Clipboard {...props} value={value} onValueChange={(details) => setValue(details.value)}>
        <Clipboard.Label>复制链接</Clipboard.Label>
        <Clipboard.Control>
          <Clipboard.Input />
          <Clipboard.Trigger aria-label="复制">
            <Clipboard.Indicator copied={<IconCheck />}>
              <IconCopy />
            </Clipboard.Indicator>
          </Clipboard.Trigger>
        </Clipboard.Control>
      </Clipboard>
      <output className="text-sm text-ink-dim">当前值：{value}</output>
    </>
  )
}
