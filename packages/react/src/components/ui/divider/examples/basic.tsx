import type { DividerProps } from '@yaniverse/react/components'
import { Divider } from '@yaniverse/react/components'

export default function Example(props: DividerProps) {
  return (
    <div className="w-80">
      <p>上方内容</p>
      <Divider {...props} />
      <p>下方内容</p>
    </div>
  )
}
