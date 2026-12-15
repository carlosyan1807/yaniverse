import type { ProgressProps } from '@yaniverse/react/components'
import { Progress } from '@yaniverse/react/components'

export default function Example(props: ProgressProps) {
  return (
    <Progress {...props}>
      <Progress.CircleContainer>
        <Progress.Circle>
          <Progress.CircleTrack />
          <Progress.CircleRange />
        </Progress.Circle>
        <Progress.ValueText />
      </Progress.CircleContainer>
    </Progress>
  )
}
