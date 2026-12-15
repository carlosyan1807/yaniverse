import { useState } from 'react'

import type { NumberInputProps } from '@yaniverse/react/components'
import { NumberInput } from '@yaniverse/react/components'

export default function Example(props: NumberInputProps) {
  // 受控务必用 string 持有（货币/千分位等格式下转 number 会丢格式，官方指南原话）
  const [value, setValue] = useState('5')

  return (
    <>
      <NumberInput {...props} value={value} onValueChange={(details) => setValue(details.value)} className="w-40">
        <NumberInput.Label>数量</NumberInput.Label>
        <NumberInput.Control>
          <NumberInput.Input />
          <NumberInput.IncrementTrigger />
          <NumberInput.DecrementTrigger />
        </NumberInput.Control>
      </NumberInput>
      <output className="text-sm text-ink-dim">当前值：{value}</output>
    </>
  )
}
