// biome-ignore-all lint/suspicious/noArrayIndexKey: 静态演示内容行，index 即稳定行号
import { scrollAreaRecipe } from '@yaniverse/design/recipes'
import type { ScrollAreaProps } from '@yaniverse/react/components'
import { ScrollArea } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

// offset 的 none 与「不传」等价（Default/Both 已展示贴边），故只列有边距的四档
const offsetOptions = getKeys(scrollAreaRecipe.variants.offsetX).filter((o) => o !== 'none')

export default function Example(props: ScrollAreaProps) {
  return (
    <>
      {/* 双轴同值直接双传（无快捷）：竖条 me- 离边 + 横条 mb- 离底，角双值 */}
      <StoryRow>
        {offsetOptions.map((offset) => (
          <div key={offset} className="flex flex-col gap-2">
            <span className="text-xs text-ink-dim">
              offsetX={offset} offsetY={offset}
            </span>
            <ScrollArea
              {...props}
              offsetX={offset}
              offsetY={offset}
              orientations="both"
              className="h-40 w-44 rounded-md border border-edge">
              {Array.from({ length: 12 }).map((_, i) => (
                <p key={i} className="w-72 px-3 py-1 text-sm text-ink-dim">
                  滚动内容行 {i + 1}，横向延展触发双向滚动
                </p>
              ))}
            </ScrollArea>
          </div>
        ))}
      </StoryRow>
      {/* 混合双传：横竖各值（table 现场即 offsetX=xs + 竖条贴边） */}
      <StoryRow>
        <div className="flex flex-col gap-2">
          <span className="text-xs text-ink-dim">offsetX=xs offsetY=md（混合）</span>
          <ScrollArea
            {...props}
            offsetX="xs"
            offsetY="md"
            orientations="both"
            className="h-40 w-44 rounded-md border border-edge">
            {Array.from({ length: 12 }).map((_, i) => (
              <p key={i} className="w-72 px-3 py-1 text-sm text-ink-dim">
                滚动内容行 {i + 1}，横向延展触发双向滚动
              </p>
            ))}
          </ScrollArea>
        </div>
      </StoryRow>
      {/* 单轴 offsetX：横条离底（mb-，顶满宽不缩短）——table 现场即此用法 */}
      <StoryRow>
        {(['xs', 'md'] as const).map((offsetX) => (
          <div key={offsetX} className="flex flex-col gap-2">
            <span className="text-xs text-ink-dim">offsetX={offsetX}（横条离底）</span>
            <ScrollArea
              {...props}
              offsetX={offsetX}
              orientations="horizontal"
              className="h-20 w-64 rounded-md border border-edge">
              <p className="w-lg px-3 py-3 text-sm text-ink-dim">横向延展触发水平滚动的长内容</p>
            </ScrollArea>
          </div>
        ))}
      </StoryRow>
      {/* 单轴 offsetY：竖条离边（me-，RTL 镜像） */}
      <StoryRow>
        {offsetOptions.map((offsetY) => (
          <div key={offsetY} className="flex flex-col gap-2">
            <span className="text-xs text-ink-dim">offsetY={offsetY}（竖条离边）</span>
            <ScrollArea
              {...props}
              offsetY={offsetY}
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
    </>
  )
}
