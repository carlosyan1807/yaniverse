import { numberInputRecipe } from '@yaniverse/design/recipes'
import type { NumberInputProps } from '@yaniverse/react/components'
import { NumberInput } from '@yaniverse/react/components'

import { getKeys } from '#/stories/utils.ts'

const sizeOptions = getKeys(numberInputRecipe.variants.size)

export default function Example(props: NumberInputProps) {
  return (
    <>
      {sizeOptions.map((size) => (
        <NumberInput key={size} {...props} size={size}>
          <NumberInput.Label>size={size}</NumberInput.Label>
          <NumberInput.Control>
            <NumberInput.Input />
            <NumberInput.IncrementTrigger />
            <NumberInput.DecrementTrigger />
          </NumberInput.Control>
        </NumberInput>
      ))}
    </>
  )
}
