import { passwordInputRecipe } from '@yaniverse/design/recipes'
import type { PasswordInputProps } from '@yaniverse/react/components'
import { PasswordInput } from '@yaniverse/react/components'

import { getKeys } from '#/stories/utils.ts'

const roundedOptions = getKeys(passwordInputRecipe.variants.rounded)

export default function Example(props: PasswordInputProps) {
  return (
    <>
      {roundedOptions.map((rounded) => (
        <PasswordInput key={rounded} {...props} rounded={rounded} placeholder={`rounded: ${String(rounded)}`} />
      ))}
    </>
  )
}
