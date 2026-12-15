import type { PinInputProps } from '@yaniverse/react/components'
import { PinInput } from '@yaniverse/react/components'

import { indexes } from './shared.ts'

export default function Example(props: PinInputProps) {
  return (
    <>
      <PinInput {...props} disabled>
        <PinInput.Label>验证码（禁用）</PinInput.Label>
        <PinInput.Control>
          {indexes.map((index) => (
            <PinInput.Input key={index} index={index} />
          ))}
        </PinInput.Control>
      </PinInput>
      <PinInput {...props} invalid>
        <PinInput.Label>验证码（无效）</PinInput.Label>
        <PinInput.Control>
          {indexes.map((index) => (
            <PinInput.Input key={index} index={index} />
          ))}
        </PinInput.Control>
      </PinInput>
    </>
  )
}
