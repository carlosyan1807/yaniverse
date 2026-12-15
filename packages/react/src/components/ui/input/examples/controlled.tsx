import { useState } from 'react'

import type { InputProps } from '@yaniverse/react/components'
import { Input } from '@yaniverse/react/components'

export default function Example(props: InputProps) {
  const [value, setValue] = useState('ABC')
  return (
    <>
      <Input {...props} value={value} onChange={(event) => setValue(event.currentTarget.value)} />
      <p className="text-sm text-ink-dim">当前值：{value}</p>
    </>
  )
}
