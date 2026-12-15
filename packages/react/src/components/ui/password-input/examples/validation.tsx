import { useState } from 'react'

import type { PasswordInputProps } from '@yaniverse/react/components'
import { PasswordInput } from '@yaniverse/react/components'

export default function Example(props: PasswordInputProps) {
  const [password, setPassword] = useState('')
  const valid = password.length >= 6

  return (
    <>
      <PasswordInput
        {...props}
        invalid={!valid && password.length > 0}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {password.length > 0 ? <output className="text-sm text-ink-dim">{valid ? '可用' : '至少 6 位'}</output> : null}
    </>
  )
}
