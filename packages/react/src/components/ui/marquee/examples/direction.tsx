import type { MarqueeProps } from '@yaniverse/react/components'

import { StoryRow, StorySection } from '#/stories/components/index.ts'

import { Demo } from './shared.tsx'

export default function Example(props: MarqueeProps) {
  return (
    <StoryRow>
      <StorySection title="反向" description="reverse 反转滚动方向">
        <Demo {...props} reverse className="w-96" />
      </StorySection>
      <StorySection title="竖向" description="side=bottom 纵向滚动（容器给定高度）">
        <Demo {...props} side="bottom" className="h-64" />
      </StorySection>
    </StoryRow>
  )
}
