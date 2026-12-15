import type { SplitterProps } from '@yaniverse/react/components'
import { Splitter } from '@yaniverse/react/components'

export default function Example(props: SplitterProps) {
  return (
    <div className="h-64 w-96">
      <Splitter {...props}>
        <Splitter.Panel id="a" className="grid place-items-center">
          面板 A
        </Splitter.Panel>
        {/* children 逃生口：自定义内容替换默认的 separator + indicator 组合 */}
        <Splitter.ResizeTrigger id="a:b" aria-label="调整大小">
          <span aria-hidden className="text-xs text-ink-dim">
            ⋮
          </span>
        </Splitter.ResizeTrigger>
        <Splitter.Panel id="b" className="grid place-items-center">
          面板 B
        </Splitter.Panel>
      </Splitter>
    </div>
  )
}
