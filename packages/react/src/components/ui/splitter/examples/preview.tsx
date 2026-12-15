import type { SplitterProps } from '@yaniverse/react/components'
import { Splitter } from '@yaniverse/react/components'

export default function Example(props: SplitterProps) {
  return (
    <div className="h-[90dvh] w-[90dvw] rounded-md bg-surface bg-radial from-seam from-[1px] to-transparent to-[1px] bg-size-[1em_1em] bg-center">
      <Splitter {...props} panels={[{ id: 'a', minSize: 20 }, { id: 'b' }]} defaultSize={[100, 0]}>
        <Splitter.Panel id="a" className="rounded-md border border-seam bg-canvas">
          页面预览
        </Splitter.Panel>
        <Splitter.ResizeTrigger id="a:b" />
        <Splitter.Panel id="b"></Splitter.Panel>
      </Splitter>
    </div>
  )
}
