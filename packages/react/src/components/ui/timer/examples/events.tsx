import { useState } from 'react'

import type { TimerProps } from '@yaniverse/react/components'
import { Timer } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'

export default function Example(props: TimerProps) {
  const [ticks, setTicks] = useState(0)
  const [done, setDone] = useState(false)
  return (
    <>
      <Timer {...props} targetMs={5 * 1000} onTick={() => setTicks((t) => t + 1)} onComplete={() => setDone(true)}>
        <Timer.Area>
          <Timer.Item type="seconds" />
          <span>秒</span>
        </Timer.Area>
        <Timer.Control>
          <StoryRow>
            <Timer.ActionTrigger action="start">开始</Timer.ActionTrigger>
            <Timer.ActionTrigger action="reset">重置</Timer.ActionTrigger>
          </StoryRow>
        </Timer.Control>
      </Timer>
      <output className="text-sm text-ink-dim">
        Ticks：{ticks} {done ? '（已到点）' : ''}
      </output>
    </>
  )
}
