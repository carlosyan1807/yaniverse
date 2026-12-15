import { passwordInputRecipe } from '@yaniverse/design/recipes'
import type { PasswordInputProps } from '@yaniverse/react/components'
import { PasswordInput } from '@yaniverse/react/components'

import { getKeys } from '#/stories/utils.ts'

const sizeOptions = getKeys(passwordInputRecipe.variants.size)

export default function Example(props: PasswordInputProps) {
  return (
    <>
      {sizeOptions.map((size) => (
        <PasswordInput key={size} {...props} size={size} placeholder={`size: ${String(size)}`} />
      ))}
    </>
  )
}
