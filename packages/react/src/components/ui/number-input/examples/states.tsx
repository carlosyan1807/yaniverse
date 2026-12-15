import { Fragment } from 'react'

import { numberInputRecipe } from '@yaniverse/design/recipes'
import type { NumberInputProps } from '@yaniverse/react/components'
import { NumberInput } from '@yaniverse/react/components'

import { getKeys } from '#/stories/utils.ts'

const variantOptions = getKeys(numberInputRecipe.variants.variant)

export default function Example(props: NumberInputProps) {
  return (
    <>
      {variantOptions.map((variant) => (
        <Fragment key={variant}>
          <NumberInput key={variant} {...props} variant={variant} disabled>
            <NumberInput.Label>variant={variant} disabled=true</NumberInput.Label>
            <NumberInput.Control>
              <NumberInput.Input />
              <NumberInput.IncrementTrigger />
              <NumberInput.DecrementTrigger />
            </NumberInput.Control>
          </NumberInput>
          <NumberInput key={variant} {...props} variant={variant} invalid>
            <NumberInput.Label>variant={variant} invalid=true</NumberInput.Label>
            <NumberInput.Control>
              <NumberInput.Input />
              <NumberInput.IncrementTrigger />
              <NumberInput.DecrementTrigger />
            </NumberInput.Control>
          </NumberInput>
        </Fragment>
      ))}
    </>
  )
}
