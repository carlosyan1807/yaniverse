// biome-ignore-all lint/suspicious/noArrayIndexKey: 静态演示内容行，index 即稳定行号
import type { ScrollAreaProps } from '@yaniverse/react/components'
import { ScrollArea } from '@yaniverse/react/components'

export default function Example(props: ScrollAreaProps) {
  return (
    <ScrollArea
      {...props}
      autoHide
      className="h-40 w-64 rounded-md border border-edge"
      classNames={{ viewport: 'p-3 text-ink-dim text-sm' }}>
      {Array.from({ length: 20 }).map((_, i) => (
        <p key={i} className="py-1">
          滚动内容行 {i + 1}
        </p>
      ))}
    </ScrollArea>
  )
}
