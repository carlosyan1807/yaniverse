import { kbdRecipe } from '@yaniverse/design/recipes'
import type { KbdProps } from '@yaniverse/react/components'
import { Kbd } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const variantOptions = getKeys(kbdRecipe.variants.variant)

export default function Example(props: KbdProps) {
  return (
    <StoryRow className="gap-3">
      {variantOptions.map((variant) => (
        <Kbd key={variant} {...props} variant={variant} />
      ))}
    </StoryRow>
  )
}
