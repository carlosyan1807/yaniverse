import type { NumberInputProps } from '@yaniverse/react/components'
import { NumberInput } from '@yaniverse/react/components'

export default function Example(props: NumberInputProps) {
  return (
    <NumberInput {...props} defaultValue="4" min={0} max={10} step={2} className="w-40">
      <NumberInput.Label>数量（0～10，步进 2）</NumberInput.Label>
      <NumberInput.Control>
        <NumberInput.Input />
        <NumberInput.IncrementTrigger />
        <NumberInput.DecrementTrigger />
      </NumberInput.Control>
    </NumberInput>
  )
}
