import type { SplitterProps } from '@yaniverse/react/components'
import { Splitter } from '@yaniverse/react/components'

export default function Example(props: SplitterProps) {
  return (
    <div className="h-64 w-96">
      <Splitter {...props}>
        <Splitter.Panel id="a" className="grid place-items-center">
          面板 A
        </Splitter.Panel>
        <Splitter.ResizeTrigger id="a:b" aria-label="调整大小" />
        <Splitter.Panel id="b" className="grid place-items-center">
          面板 B
        </Splitter.Panel>
      </Splitter>
    </div>
  )
}
