import type { SwitchProps } from '@yaniverse/react/components'
import { Switch } from '@yaniverse/react/components'

export default function Example(props: SwitchProps) {
  return (
    <Switch.Root {...props}>
      <Switch.Control>
        <Switch.Thumb />
      </Switch.Control>
      <Switch.Label>启用推送</Switch.Label>
    </Switch.Root>
  )
}
