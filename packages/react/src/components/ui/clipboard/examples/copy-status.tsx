import { useState } from 'react'

import type { ClipboardProps } from '@yaniverse/react/components'
import { Clipboard } from '@yaniverse/react/components'

import { IconCheck, IconCopy } from '#/components/icons/index.ts'

import { demoUrl } from './shared.ts'

export default function Example(props: ClipboardProps) {
  const [count, setCount] = useState(0)
  return (
    <>
      <Clipboard
        {...props}
        value={demoUrl}
        onStatusChange={(details) => {
          if (details.copied) setCount((c) => c + 1)
        }}>
        <Clipboard.Control>
          <Clipboard.Trigger aria-label="复制">
            <Clipboard.Indicator copied={<IconCheck />}>
              <IconCopy />
            </Clipboard.Indicator>
            <Clipboard.ValueText />
          </Clipboard.Trigger>
        </Clipboard.Control>
      </Clipboard>
      <output className="text-sm text-ink-dim">已复制 {count} 次</output>
    </>
  )
}
