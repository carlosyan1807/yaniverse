import { useState } from 'react'

import type { SwapProps } from '@yaniverse/react/components'
import { Button, IconMoon, IconSun, Swap } from '@yaniverse/react/components'

export default function Example(props: SwapProps) {
  const [on, setOn] = useState(false)
  return (
    <>
      <Swap {...props} swap={on} aria-label="切换主题">
        <Swap.Indicator type="off">
          <IconMoon />
        </Swap.Indicator>
        <Swap.Indicator type="on">
          <IconSun />
        </Swap.Indicator>
      </Swap>
      <Button variant="subtle" intent="neutral" onClick={() => setOn((v) => !v)}>
        切换（当前{on ? '开' : '关'}）
      </Button>
    </>
  )
}
