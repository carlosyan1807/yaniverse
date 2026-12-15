import { kbdRecipe } from '@yaniverse/design/recipes'
import { Kbd } from '@yaniverse/react/components'

import { getKeys } from '#/stories/utils.ts'

const appearanceOptions = getKeys(kbdRecipe.variants.appearance)

export default function Example() {
  return (
    <>
      {appearanceOptions.map((appearance) => (
        <Kbd.Group key={appearance} appearance={appearance} keyValues={['shift', 'tab']} />
      ))}
    </>
  )
}
