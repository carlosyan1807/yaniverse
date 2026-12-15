import type { TooltipProps } from '@yaniverse/react/components'
import { Button, Tooltip } from '@yaniverse/react/components'

export default function Example(props: TooltipProps) {
  return (
    <Tooltip {...props} content="提示内容">
      <Button variant="subtle" intent="neutral">
        悬停我
      </Button>
    </Tooltip>
  )
}
