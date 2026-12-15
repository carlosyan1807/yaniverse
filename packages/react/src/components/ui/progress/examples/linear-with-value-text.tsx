import type { ProgressProps } from '@yaniverse/react/components'
import { Progress } from '@yaniverse/react/components'

export default function Example(props: ProgressProps) {
  return (
    <Progress {...props} value={72}>
      <Progress.Label>上传进度</Progress.Label>
      <Progress.ValueText />
      <Progress.Track>
        <Progress.Range />
      </Progress.Track>
    </Progress>
  )
}
