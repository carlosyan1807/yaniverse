import { Fragment } from 'react'

import { passwordInputRecipe } from '@yaniverse/design/recipes'
import type { PasswordInputProps } from '@yaniverse/react/components'
import { PasswordInput } from '@yaniverse/react/components'

import { getKeys } from '#/stories/utils.ts'

const variantOptions = getKeys(passwordInputRecipe.variants.variant)

export default function Example(props: PasswordInputProps) {
  return (
    <>
      {variantOptions.map((variant) => (
        <Fragment key={variant}>
          <PasswordInput {...props} variant={variant} disabled />
          <PasswordInput {...props} variant={variant} invalid />
        </Fragment>
      ))}
    </>
  )
}
