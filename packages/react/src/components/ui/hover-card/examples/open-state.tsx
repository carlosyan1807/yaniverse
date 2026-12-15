import { useState } from 'react'

import type { HoverCardProps } from '@yaniverse/react/components'
import { HoverCard } from '@yaniverse/react/components'

export default function Example(props: HoverCardProps) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <HoverCard {...props} open={open} onOpenChange={(details) => setOpen(details.open)}>
        <HoverCard.Trigger className="underline">悬停查看</HoverCard.Trigger>
        <HoverCard.Content className="w-56 text-sm">这是悬浮卡片的内容。</HoverCard.Content>
      </HoverCard>
      <output className="text-sm text-ink-dim">当前：{open ? '开' : '关'}</output>
    </>
  )
}
