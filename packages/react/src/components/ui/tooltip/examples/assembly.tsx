import type { TooltipProps } from '@yaniverse/react/components'
import { Button, Tooltip } from '@yaniverse/react/components'

export default function Example(props: TooltipProps) {
  return (
    <Tooltip.Root {...props}>
      <Tooltip.Trigger asChild showWhenDisabled>
        <Button variant="subtle" intent="neutral" disabled>
          悬停我
        </Button>
      </Tooltip.Trigger>
      <Tooltip.Content>提示内容</Tooltip.Content>
    </Tooltip.Root>
  )
}
