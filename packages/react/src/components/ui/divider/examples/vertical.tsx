import type { DividerProps } from '@yaniverse/react/components'
import { Divider } from '@yaniverse/react/components'

export default function Example(props: DividerProps) {
  return (
    <div className="flex h-8 items-center gap-4">
      <span>左</span>
      <Divider {...props} orientation="vertical" />
      <span>中</span>
      <Divider {...props} orientation="vertical" />
      <span>右</span>
    </div>
  )
}
