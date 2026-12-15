import { useState } from 'react'

import type { FloatingPanelProps } from '@yaniverse/react/components'
import { FloatingPanel } from '@yaniverse/react/components'

import { PanelChrome } from './shared.tsx'

export default function Example(props: FloatingPanelProps) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <FloatingPanel {...props} open={open} onOpenChange={(details) => setOpen(details.open)}>
        <FloatingPanel.Trigger>开关面板</FloatingPanel.Trigger>
        <PanelChrome />
      </FloatingPanel>
      <output className="text-sm text-ink-dim">当前：{open ? '开' : '关'}</output>
    </>
  )
}
