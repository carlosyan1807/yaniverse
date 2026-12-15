// biome-ignore-all lint/suspicious/noArrayIndexKey: 静态演示内容行，index 即稳定行号
import { scrollAreaRecipe } from '@yaniverse/design/recipes'
import type { ScrollAreaProps } from '@yaniverse/react/components'
import { ScrollArea } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

// gap 的 none 是「零缝」对照基准，按序列保留
const gapXOptions = getKeys(scrollAreaRecipe.variants.gapX)
const gapYOptions = getKeys(scrollAreaRecipe.variants.gapY)

export default function Example(props: ScrollAreaProps) {
  return (
    <>
      <StoryRow>
        {gapYOptions.map((gapY) => (
          <div key={gapY} className="flex flex-col gap-2">
            <span className="text-xs text-ink-dim">gapY={gapY}（竖条缝）</span>
            <ScrollArea
              {...props}
              gutter
              gapY={gapY}
              orientations="both"
              classNames={{ content: 'border-edge border-e' }}
              className="h-40 w-40 rounded-md border border-edge">
              {Array.from({ length: 12 }).map((_, i) => (
                <p key={i} className="w-56 border-b border-edge px-2 py-1.5 text-xs">
                  行 {i + 1}
                </p>
              ))}
            </ScrollArea>
          </div>
        ))}
      </StoryRow>
      <StoryRow>
        {gapXOptions.map((gapX) => (
          <div key={gapX} className="flex flex-col gap-2">
            <span className="text-xs text-ink-dim">gapX={gapX}（横条缝）</span>
            <ScrollArea
              {...props}
              gutter
              gapX={gapX}
              orientations="both"
              classNames={{ viewport: 'bg-surface' }}
              className="h-40 w-40 rounded-md border border-edge">
              {Array.from({ length: 12 }).map((_, i) => (
                <p key={i} className="w-56 border-b border-edge px-2 py-1.5 text-xs">
                  行 {i + 1}
                </p>
              ))}
            </ScrollArea>
          </div>
        ))}
      </StoryRow>
    </>
  )
}
