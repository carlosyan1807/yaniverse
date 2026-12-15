import type { PopoverProps } from '@yaniverse/react/components'
import { Popover } from '@yaniverse/react/components'

import { StoryRow, StorySection } from '#/stories/components/index.ts'

export default function Example(props: PopoverProps) {
  return (
    <StoryRow>
      <StorySection title="上方">
        <Popover {...props} defaultOpen positioning={{ placement: 'top' }}>
          <Popover.Trigger>上方浮层</Popover.Trigger>
          <Popover.Content className="w-64">
            <Popover.Title>浮层标题</Popover.Title>
            <p className="text-sm text-ink-dim">浮层正文内容</p>
          </Popover.Content>
        </Popover>
      </StorySection>
      <StorySection title="下方">
        <Popover {...props} defaultOpen positioning={{ placement: 'bottom' }}>
          <Popover.Trigger>下方浮层</Popover.Trigger>
          <Popover.Content className="w-64">
            <Popover.Title>浮层标题</Popover.Title>
            <p className="text-sm text-ink-dim">浮层正文内容</p>
          </Popover.Content>
        </Popover>
      </StorySection>
    </StoryRow>
  )
}
