import type { SwitchProps } from '@yaniverse/react/components'
import { Switch } from '@yaniverse/react/components'

import { intentOptions } from './shared.ts'

export default function Example(props: SwitchProps) {
  return (
    <>
      {intentOptions.map((intent) => (
        <Switch.Root key={intent} {...props} intent={intent}>
          <Switch.Control>
            <Switch.Thumb />
          </Switch.Control>
          <Switch.Label>启用推送</Switch.Label>
        </Switch.Root>
      ))}
    </>
  )
}
