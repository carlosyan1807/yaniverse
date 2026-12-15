import type { CalloutProps } from '@yaniverse/react/components'
import { Button, Callout } from '@yaniverse/react/components'

export default function Example(props: CalloutProps) {
  return (
    <Callout
      {...props}
      actions={
        <Button intent="danger" size="sm">
          重试
        </Button>
      }
    />
  )
}
