import type { PinInputProps } from '@yaniverse/react/components'
import { PinInput } from '@yaniverse/react/components'

import { indexes } from './shared.ts'

export default function Example(props: PinInputProps) {
  return (
    <PinInput {...props} mask placeholder="*">
      <PinInput.Label>支付密码</PinInput.Label>
      <PinInput.Control>
        {indexes.map((index) => (
          <PinInput.Input key={index} index={index} />
        ))}
      </PinInput.Control>
    </PinInput>
  )
}
