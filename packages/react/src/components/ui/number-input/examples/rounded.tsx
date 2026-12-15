import { numberInputRecipe } from '@yaniverse/design/recipes'
import type { NumberInputProps } from '@yaniverse/react/components'
import { NumberInput } from '@yaniverse/react/components'

import { getKeys } from '#/stories/utils.ts'

const roundedOptions = getKeys(numberInputRecipe.variants.rounded)

export default function Example(props: NumberInputProps) {
  return (
    <>
      {roundedOptions.map((rounded) => (
        <NumberInput key={rounded} {...props} rounded={rounded}>
          <NumberInput.Label>rounded={rounded}</NumberInput.Label>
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
