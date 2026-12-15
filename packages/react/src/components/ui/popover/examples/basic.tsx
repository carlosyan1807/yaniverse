import type { PopoverProps } from '@yaniverse/react/components'
import { Popover } from '@yaniverse/react/components'

export default function Example(props: PopoverProps) {
  return (
    <Popover {...props}>
      <Popover.Trigger>打开浮层</Popover.Trigger>
      <Popover.Content className="w-64">
        <Popover.Title>浮层标题</Popover.Title>
        <p className="text-sm text-ink-dim">浮层正文内容</p>
      </Popover.Content>
    </Popover>
  )
}
