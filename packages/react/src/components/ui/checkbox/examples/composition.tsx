import type { CheckboxProps } from '@yaniverse/react/components'
import { Checkbox } from '@yaniverse/react/components'

export default function Example(props: CheckboxProps) {
  return (
    <Checkbox.Root {...props} defaultChecked>
      <Checkbox.Control>
        <Checkbox.Indicator />
      </Checkbox.Control>
      <Checkbox.Label>订阅通知</Checkbox.Label>
    </Checkbox.Root>
  )
}
