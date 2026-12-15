// biome-ignore-all lint/suspicious/noArrayIndexKey: 静态演示内容行，index 即稳定行号
import type { ScrollAreaProps } from '@yaniverse/react/components'
import { ScrollArea } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'

export default function Example(props: ScrollAreaProps) {
  return (
    <StoryRow>
      {[false, true].map((gutter) => (
        <div key={String(gutter)} className="flex flex-col gap-2">
          <span className="text-xs text-ink-dim">{gutter ? 'gutter（内容避让）' : 'overlay（对照）'}</span>
          <ScrollArea
            {...props}
            gutter={gutter}
            orientations="both"
            className="h-40 w-44 rounded-md border border-edge">
            {Array.from({ length: 12 }).map((_, i) => (
              <p key={i} className="w-72 border-b border-edge px-2 py-1.5 text-xs">
                滚动内容行 {i + 1}，横向延展触发双向滚动
              </p>
            ))}
          </ScrollArea>
        </div>
      ))}
    </StoryRow>
  )
}
