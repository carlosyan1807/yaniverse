import { useState } from 'react'

import type { PinInputProps } from '@yaniverse/react/components'
import { PinInput } from '@yaniverse/react/components'

import { indexes } from './shared.ts'

export default function Example(props: PinInputProps) {
  const [value, setValue] = useState<string[]>([])
  const [done, setDone] = useState('')
  return (
    <>
      <PinInput
        {...props}
        value={value}
        onValueChange={(details) => setValue(details.value)}
        onValueComplete={(details) => setDone(details.valueAsString)}>
        <PinInput.Label>验证码</PinInput.Label>
        <PinInput.Control>
          {indexes.map((index) => (
            <PinInput.Input key={index} index={index} />
          ))}
        </PinInput.Control>
      </PinInput>
      <output className="text-sm text-ink-dim">
        当前：{value.join('') || '无'}
        {done ? `（完成：${done}）` : ''}
      </output>
    </>
  )
}
