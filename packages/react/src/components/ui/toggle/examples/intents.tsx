import { toggleRecipe } from '@yaniverse/design/recipes'
import type { ToggleProps } from '@yaniverse/react/components'
import { Toggle } from '@yaniverse/react/components'

import { getKeys } from '#/stories/utils.ts'

const intentOptions = getKeys(toggleRecipe.variants.intent)

export default function Example(props: ToggleProps) {
  return (
    <>
      {intentOptions.map((intent) => (
        <Toggle key={intent} {...props} intent={intent} aria-label={intent}>
          <Toggle.Indicator>★</Toggle.Indicator>
        </Toggle>
      ))}
    </>
  )
}
