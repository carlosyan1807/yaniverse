// biome-ignore-all lint/suspicious/noArrayIndexKey: 静态演示内容行，index 即稳定行号
import { scrollAreaRecipe } from '@yaniverse/design/recipes'
import type { ScrollAreaProps } from '@yaniverse/react/components'
import { ScrollArea } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const thicknessOptions = getKeys(scrollAreaRecipe.variants.thickness)

export default function Example(props: ScrollAreaProps) {
  return (
    <StoryRow>
      {thicknessOptions.map((thickness) => (
        <div key={thickness} className="flex flex-col gap-2">
          <span className="text-xs text-ink-dim">{thickness}</span>
          <ScrollArea
            {...props}
            thickness={thickness}
            className="h-40 w-44 rounded-md border border-edge"
            classNames={{ viewport: 'p-3 text-ink-dim text-sm' }}>
            {Array.from({ length: 20 }).map((_, i) => (
              <p key={i} className="py-1">
                滚动内容行 {i + 1}
              </p>
            ))}
          </ScrollArea>
        </div>
      ))}
    </StoryRow>
  )
}
