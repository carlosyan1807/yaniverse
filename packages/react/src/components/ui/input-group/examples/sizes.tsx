import { inputGroupRecipe } from '@yaniverse/design/recipes'
import type { InputGroupProps } from '@yaniverse/react/components'
import { Input, InputGroup } from '@yaniverse/react/components'

import { IconUser } from '#/components/icons/index.ts'
import { getKeys } from '#/stories/utils.ts'

const sizeOptions = getKeys(inputGroupRecipe.variants.size)

export default function Example(props: InputGroupProps) {
  return (
    <>
      {sizeOptions.map((size) => (
        <InputGroup key={size} {...props} size={size}>
          <Input placeholder={`size: ${size}`} />
          <InputGroup.Addon>
            <IconUser />
          </InputGroup.Addon>
        </InputGroup>
      ))}
    </>
  )
}
