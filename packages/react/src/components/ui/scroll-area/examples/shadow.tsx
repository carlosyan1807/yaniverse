// biome-ignore-all lint/suspicious/noArrayIndexKey: 静态演示内容行，index 即稳定行号
import type { CSSProperties } from 'react'

import type { ScrollAreaProps } from '@yaniverse/react/components'
import { ScrollArea } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'

export default function Example(props: ScrollAreaProps) {
  return (
    <StoryRow>
      <div className="flex flex-col gap-2">
        <span className="text-xs text-ink-dim">shadow（垂直，缺省宽度）</span>
        <ScrollArea {...props} shadow className="h-40 w-64 rounded-md border border-edge">
          {Array.from({ length: 20 }).map((_, i) => (
            <p key={i} className="px-3 py-1 text-sm text-ink-dim">
              滚动内容行 {i + 1}
            </p>
          ))}
        </ScrollArea>
      </div>
      <div className="flex flex-col gap-2">
        {/* 淡出宽度经 style 直设 --shadow-size 覆盖（shadowSize prop 已删，见 scroll-area.md 决策） */}
        {/* 单轴演示：双轴同屏时 mask-image 单属性后写胜（y 覆盖 x），故 shadow 只承诺单轴语义 */}
        <span className="text-xs text-ink-dim">shadow（水平 + 宽度覆盖 32px）</span>
        <ScrollArea
          {...props}
          shadow
          orientations="horizontal"
          style={{ '--shadow-size': '32px' } as CSSProperties}
          className="h-20 w-64 rounded-md border border-edge">
          <p className="w-lg px-3 py-3 text-sm text-ink-dim">横向延展触发水平滚动的长内容，单轴演示水平淡出</p>
        </ScrollArea>
      </div>
    </StoryRow>
  )
}
