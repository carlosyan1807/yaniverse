import { inputGroupRecipe } from '@yaniverse/design/recipes'
import type { InputGroupProps } from '@yaniverse/react/components'
import { Input, InputGroup } from '@yaniverse/react/components'

import { IconUser } from '#/components/icons/index.ts'
import { getKeys } from '#/stories/utils.ts'

const variantOptions = getKeys(inputGroupRecipe.variants.variant)

export default function Example(props: InputGroupProps) {
  return (
    <>
      {variantOptions.map((variant) => (
        <InputGroup key={variant} {...props} variant={variant}>
          <Input placeholder={`variant: ${variant}`} disabled />
          <InputGroup.Addon>
            <IconUser />
          </InputGroup.Addon>
        </InputGroup>
      ))}
      {variantOptions.map((variant) => (
        <InputGroup key={variant} {...props} variant={variant}>
          <Input placeholder={`variant: ${variant}`} aria-invalid />
          <InputGroup.Addon>
            <IconUser />
          </InputGroup.Addon>
        </InputGroup>
      ))}
    </>
  )
}
