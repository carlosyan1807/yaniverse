import { calloutRecipe } from '@yaniverse/design/recipes'
import type { CalloutProps } from '@yaniverse/react/components'
import { Callout } from '@yaniverse/react/components'

import { getKeys } from '#/stories/utils.ts'

const accentOptions = getKeys(calloutRecipe.variants.accent)

export default function Example(props: CalloutProps) {
  return (
    <>
      {accentOptions.map((accent) => (
        <Callout key={accent} intent="info" {...props} accent={accent} />
      ))}
    </>
  )
}
