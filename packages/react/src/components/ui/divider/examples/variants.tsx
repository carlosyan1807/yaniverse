import { dividerRecipe } from '@yaniverse/design/recipes'
import type { DividerProps } from '@yaniverse/react/components'
import { Divider } from '@yaniverse/react/components'

import { getKeys } from '#/stories/utils.ts'

const variantOptions = getKeys(dividerRecipe.variants.variant)

export default function Example(props: DividerProps) {
  return (
    <>
      {variantOptions.map((variant) => (
        <Divider key={variant} {...props} variant={variant} />
      ))}
    </>
  )
}
