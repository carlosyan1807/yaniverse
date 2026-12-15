import type { InputProps } from '@yaniverse/react/components'
import { Input } from '@yaniverse/react/components'

import { variantOptions } from './shared.tsx'

export default function Example(props: InputProps) {
  return (
    <>
      {variantOptions.map((variant) => (
        <Input key={variant} {...props} variant={variant} placeholder={`variant: ${String(variant)}`} />
      ))}
    </>
  )
}
