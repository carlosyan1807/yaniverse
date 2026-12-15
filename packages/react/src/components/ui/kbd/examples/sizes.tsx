import { kbdRecipe } from '@yaniverse/design/recipes'
import type { KbdProps } from '@yaniverse/react/components'
import { Kbd } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const sizeOptions = getKeys(kbdRecipe.variants.size)

export default function Example(props: KbdProps) {
  return (
    <StoryRow className="gap-3">
      {sizeOptions.map((size) => (
        <Kbd key={size} {...props} size={size} />
      ))}
    </StoryRow>
  )
}
