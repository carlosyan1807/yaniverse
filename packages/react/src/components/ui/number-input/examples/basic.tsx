import type { NumberInputProps } from '@yaniverse/react/components'
import { NumberInput } from '@yaniverse/react/components'

export default function Example(props: NumberInputProps) {
  return (
    <NumberInput {...props}>
      <NumberInput.Label>数量</NumberInput.Label>
      <NumberInput.Control>
        <NumberInput.Input />
        <NumberInput.IncrementTrigger />
        <NumberInput.DecrementTrigger />
      </NumberInput.Control>
    </NumberInput>
  )
}
