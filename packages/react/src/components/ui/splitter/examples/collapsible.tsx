import type { SplitterProps } from '@yaniverse/react/components'
import { Splitter } from '@yaniverse/react/components'

export default function Example(props: SplitterProps) {
  return (
    <div className="h-64 w-96">
      <Splitter
        {...props}
        defaultSize={[20, 80]}
        panels={[
          { id: 'a', collapsible: true, collapsedSize: 5, minSize: 10, maxSize: 40 },
          { id: 'b', minSize: 50 },
        ]}>
        <Splitter.Panel id="a" className="grid place-items-center">
          侧边栏（双击折叠）
        </Splitter.Panel>
        <Splitter.ResizeTrigger id="a:b" aria-label="调整大小" />
        <Splitter.Panel id="b" className="grid place-items-center">
          面板 B
        </Splitter.Panel>
      </Splitter>
    </div>
  )
}
