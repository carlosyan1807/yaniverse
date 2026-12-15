import type { TimerProps } from '@yaniverse/react/components'
import { Timer } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'

export default function Example(props: TimerProps) {
  return (
    <Timer {...props} countdown startMs={5 * 60 * 1000}>
      <Timer.Area>
        <Timer.Item type="minutes" />
        <span>分</span>
        <Timer.Separator>:</Timer.Separator>
        <Timer.Item type="seconds" />
        <span>秒</span>
      </Timer.Area>
      <Timer.Control>
        <StoryRow>
          <Timer.ActionTrigger action="start">开始</Timer.ActionTrigger>
          <Timer.ActionTrigger action="pause">暂停</Timer.ActionTrigger>
          <Timer.ActionTrigger action="reset">重置</Timer.ActionTrigger>
        </StoryRow>
      </Timer.Control>
    </Timer>
  )
}
