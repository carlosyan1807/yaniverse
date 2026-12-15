import { useState } from 'react'

import type { ProgressProps } from '@yaniverse/react/components'
import { Progress } from '@yaniverse/react/components'

export default function Example(props: ProgressProps) {
  const [v, setV] = useState(typeof props.value === 'number' ? props.value : 0)

  return (
    <>
      <input
        aria-label="进度值"
        max={100}
        min={0}
        type="range"
        value={v}
        onChange={(e) => {
          const next = Number.parseInt(e.currentTarget.value, 10)
          if (!Number.isNaN(next)) setV(next)
        }}
      />
      <Progress
        {...props}
        onValueChange={(details) => {
          if (typeof details.value === 'number') setV(details.value)
        }}
        value={v}>
        <Progress.Track>
          <Progress.Range />
        </Progress.Track>
      </Progress>
    </>
  )
}
