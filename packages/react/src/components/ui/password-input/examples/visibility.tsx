import { useState } from 'react'

import type { PasswordInputProps } from '@yaniverse/react/components'
import { PasswordInput } from '@yaniverse/react/components'

export default function Example(props: PasswordInputProps) {
  const [visible, setVisible] = useState(false)

  return (
    <PasswordInput
      {...props}
      label={`密码（当前${visible ? '明文' : '掩码'}）`}
      visible={visible}
      onVisibilityChange={(details) => setVisible(details.visible)}
    />
  )
}
