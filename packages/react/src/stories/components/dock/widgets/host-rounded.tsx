import type { ComponentProps } from 'react'

import { cn } from '@yaniverse/design/styling'

import { SegmentGroup } from '#/components/index.ts'
import { useStoryDockValue } from '#/stories/components/index.ts'

export function HostEl({ className, ...props }: ComponentProps<'div'>) {
  const [rounded] = useStoryDockValue<string>('badge.hostRounded', 'rounded-md')

  return <div className={cn('size-10 bg-ui-active', rounded, className)} {...props} />
}

const hostRoundedOptions = [
  { k: 'none', v: 'rounded-none' },
  { k: 'md', v: 'rounded-md' },
  { k: 'full', v: 'rounded-full' },
] as const

export function HostWidget() {
  const [rounded, setRounded] = useStoryDockValue<string | null>('badge.hostRounded', 'rounded-md')

  return (
    <SegmentGroup.Root value={rounded} onValueChange={(detail) => setRounded(detail.value)} size="sm">
      <SegmentGroup.Label>宿主圆角</SegmentGroup.Label>
      <SegmentGroup.List>
        {hostRoundedOptions.map((rounded) => (
          <SegmentGroup.Item key={rounded.k} value={rounded.v}>
            {rounded.k}
          </SegmentGroup.Item>
        ))}
      </SegmentGroup.List>
    </SegmentGroup.Root>
  )
}
