import { numberInputRecipe } from '@yaniverse/design/recipes'
import type { NumberInputProps } from '@yaniverse/react/components'
import { NumberInput } from '@yaniverse/react/components'

import { getKeys } from '#/stories/utils.ts'

const variantOptions = getKeys(numberInputRecipe.variants.variant)

export default function Example(props: NumberInputProps) {
  return (
    <>
      {variantOptions.map((variant) => (
        <NumberInput key={variant} {...props} variant={variant}>
          <NumberInput.Label>variant={variant}</NumberInput.Label>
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
