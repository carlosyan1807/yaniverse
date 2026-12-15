import type { CalloutProps } from '@yaniverse/react/components'
import { Callout } from '@yaniverse/react/components'

export default function Example(props: CalloutProps) {
  return (
    <>
      <Callout {...props} indicator="🤣" title="自定义内容" />
      <Callout {...props} indicator={false} title="无标记" />
    </>
  )
}
