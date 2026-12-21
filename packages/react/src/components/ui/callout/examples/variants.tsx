import { calloutRecipe } from '@yaniverse/design/recipes'
import type { CalloutProps } from '@yaniverse/react/components'
import { Callout } from '@yaniverse/react/components'

import { StoryGrid } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const variantOptions = getKeys(calloutRecipe.variants.variant)
const intentOptions = getKeys(calloutRecipe.variants.intent)

export default function Example(props: CalloutProps) {
  return (
    <StoryGrid
      rows={{ name: 'intent', values: intentOptions }}
      cols={{ name: 'variant', values: variantOptions }}
      renderCell={(intent, variant) => (
        <Callout {...props} description={`${variant}/${intent}`} intent={intent} variant={variant} />
      )}
    />
  )
}
