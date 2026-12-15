import type { ProgressProps } from '@yaniverse/react/components'
import { Progress } from '@yaniverse/react/components'

export default function Example(props: ProgressProps) {
  return (
    <Progress {...props} value={45}>
      <Progress.Label>下载中</Progress.Label>
      <Progress.View state="loading" />
      <Progress.Track>
        <Progress.Range />
      </Progress.Track>
    </Progress>
  )
}
