import type { NumberInputProps } from '@yaniverse/react/components'
import { NumberInput } from '@yaniverse/react/components'

export default function Example(props: NumberInputProps) {
  return (
    <NumberInput {...props} defaultValue="1280" formatOptions={{ style: 'currency', currency: 'CNY' }} className="w-48">
      <NumberInput.Label>金额</NumberInput.Label>
      <NumberInput.Control>
        <NumberInput.Input />
        <NumberInput.IncrementTrigger />
        <NumberInput.DecrementTrigger />
      </NumberInput.Control>
    </NumberInput>
  )
}
