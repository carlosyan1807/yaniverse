import type { InputProps } from '@yaniverse/react/components'
import { Input } from '@yaniverse/react/components'

import { sizeOptions } from './shared.tsx'

export default function Example(props: InputProps) {
  return (
    <>
      {sizeOptions.map((size) => (
        <Input key={size} {...props} size={size} placeholder={`size: ${String(size)}`} />
      ))}
    </>
  )
}
