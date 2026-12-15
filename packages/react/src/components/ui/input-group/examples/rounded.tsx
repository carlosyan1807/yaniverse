import { inputGroupRecipe } from '@yaniverse/design/recipes'
import type { InputGroupProps } from '@yaniverse/react/components'
import { Input, InputGroup } from '@yaniverse/react/components'

import { IconUser } from '#/components/icons/index.ts'
import { getKeys } from '#/stories/utils.ts'

const roundedOptions = getKeys(inputGroupRecipe.variants.rounded)

export default function Example(props: InputGroupProps) {
  return (
    <>
      {roundedOptions.map((rounded) => (
        <InputGroup key={rounded} {...props} rounded={rounded}>
          <Input placeholder={`rounded: ${rounded}`} />
          <InputGroup.Addon>
            <IconUser />
          </InputGroup.Addon>
        </InputGroup>
      ))}
    </>
  )
}
