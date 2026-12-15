import { passwordInputRecipe } from '@yaniverse/design/recipes'
import type { PasswordInputProps } from '@yaniverse/react/components'
import { PasswordInput } from '@yaniverse/react/components'

import { getKeys } from '#/stories/utils.ts'

const variantOptions = getKeys(passwordInputRecipe.variants.variant)

export default function Example(props: PasswordInputProps) {
  return (
    <>
      {variantOptions.map((variant) => (
        <PasswordInput key={variant} {...props} variant={variant} placeholder={`variant: ${String(variant)}`} />
      ))}
    </>
  )
}
