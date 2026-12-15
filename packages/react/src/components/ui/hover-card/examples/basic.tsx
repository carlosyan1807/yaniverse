import type { HoverCardProps } from '@yaniverse/react/components'
import { HoverCard } from '@yaniverse/react/components'

export default function Example(props: HoverCardProps) {
  return (
    <HoverCard {...props}>
      <HoverCard.Trigger className="underline">悬停查看</HoverCard.Trigger>
      <HoverCard.Content className="w-56 text-sm">这是悬浮卡片的内容。</HoverCard.Content>
    </HoverCard>
  )
}
