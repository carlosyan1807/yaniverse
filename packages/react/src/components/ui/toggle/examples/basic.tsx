import type { ToggleProps } from '@yaniverse/react/components'
import { Toggle } from '@yaniverse/react/components'

export default function Example(props: ToggleProps) {
  return (
    <Toggle {...props} aria-label="加星">
      <Toggle.Indicator>★</Toggle.Indicator>
    </Toggle>
  )
}
