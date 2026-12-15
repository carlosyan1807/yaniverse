import { progressRecipe } from '@yaniverse/design/recipes'
import type { ProgressProps } from '@yaniverse/react/components'
import { Progress } from '@yaniverse/react/components'

import { getKeys } from '#/stories/utils.ts'

const roundedOptions = getKeys(progressRecipe.variants.rounded)

export default function Example(props: ProgressProps) {
  return (
    <>
      {roundedOptions.map((rounded) => (
        <Progress key={rounded} {...props} rounded={rounded} value={60}>
          <Progress.Track>
            <Progress.Range />
          </Progress.Track>
        </Progress>
      ))}
    </>
  )
}
