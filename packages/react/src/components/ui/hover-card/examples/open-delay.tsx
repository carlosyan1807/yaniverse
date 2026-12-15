import type { HoverCardProps } from '@yaniverse/react/components'
import { HoverCard } from '@yaniverse/react/components'

export default function Example(props: HoverCardProps) {
  return (
    <HoverCard {...props} openDelay={500} closeDelay={300} defaultOpen>
      <HoverCard.Trigger className="underline">悬停查看（延迟开）</HoverCard.Trigger>
      <HoverCard.Content className="w-56 text-sm">这是悬浮卡片的内容。</HoverCard.Content>
    </HoverCard>
  )
}
