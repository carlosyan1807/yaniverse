import { useState } from 'react'

import type { PopoverProps } from '@yaniverse/react/components'
import { Popover } from '@yaniverse/react/components'

export default function Example(props: PopoverProps) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Popover {...props} open={open} onOpenChange={(details) => setOpen(details.open)}>
        <Popover.Trigger>打开浮层</Popover.Trigger>
        <Popover.Content className="w-64">
          <Popover.Title>浮层标题</Popover.Title>
          <p className="text-sm text-ink-dim">浮层正文内容</p>
        </Popover.Content>
      </Popover>
      <output className="text-sm text-ink-dim">当前：{open ? '开' : '关'}</output>
    </>
  )
}
