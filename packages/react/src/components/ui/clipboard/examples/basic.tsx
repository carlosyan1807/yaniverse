import type { ClipboardProps } from '@yaniverse/react/components'
import { Clipboard } from '@yaniverse/react/components'

import { IconCheck, IconCopy } from '#/components/icons/index.ts'

import { demoUrl } from './shared.ts'

export default function Example(props: ClipboardProps) {
  return (
    <Clipboard {...props} value={demoUrl}>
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
  )
}
