import type { InputProps } from '@yaniverse/react/components'
import { Input } from '@yaniverse/react/components'

import { roundedOptions } from './shared.tsx'

export default function Example(props: InputProps) {
  return (
    <>
      {roundedOptions.map((rounded) => (
        <Input key={rounded} {...props} rounded={rounded} placeholder={`rounded: ${String(rounded)}`} />
      ))}
    </>
  )
}
