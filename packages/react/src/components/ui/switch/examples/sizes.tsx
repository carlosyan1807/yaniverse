import type { SwitchProps } from '@yaniverse/react/components'
import { Switch } from '@yaniverse/react/components'

import { StoryGrid } from '#/stories/components/index.ts'

import { intentOptions, sizeOptions } from './shared.ts'

export default function Example(props: SwitchProps) {
  return (
    <StoryGrid
      rows={{ name: 'intent', values: intentOptions }}
      cols={{ name: 'size', values: sizeOptions }}
      renderCell={(intent, size) => (
        <Switch.Root {...props} intent={intent} size={size} defaultChecked>
          <Switch.Control>
            <Switch.Thumb />
          </Switch.Control>
          <Switch.Label>启用推送</Switch.Label>
        </Switch.Root>
      )}
    />
  )
}
