import type { ProgressProps } from '@yaniverse/react/components'
import { Progress } from '@yaniverse/react/components'

export default function Example(props: ProgressProps) {
  return (
    <Progress {...props}>
      <Progress.Track>
        <Progress.Range />
      </Progress.Track>
    </Progress>
  )
}
