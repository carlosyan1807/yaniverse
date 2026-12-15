import type { CSSProperties } from 'react'

import type { SplitterProps } from '@yaniverse/react/components'
import { Splitter } from '@yaniverse/react/components'

export default function Example(props: SplitterProps) {
  return (
    <div className="h-64 w-96">
      {/* 调色板与尺寸均可整组接管：inline 永胜 compound class；本体变量打在 root 上即对全件生效 */}
      <Splitter
        {...props}
        style={
          {
            '--splitter-indicator-color': 'var(--color-primary)',
            '--splitter-indicator-color-hover': 'var(--color-primary-hover)',
            '--splitter-handle-length': 'calc(var(--spacing) * 10)',
          } as CSSProperties
        }>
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
