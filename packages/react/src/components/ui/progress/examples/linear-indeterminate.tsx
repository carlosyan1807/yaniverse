import { progressRecipe } from '@yaniverse/design/recipes'
import type { ProgressProps } from '@yaniverse/react/components'
import { Progress } from '@yaniverse/react/components'

import { getKeys } from '#/stories/utils.ts'

const intentOptions = getKeys(progressRecipe.variants.intent)

export default function Example(props: ProgressProps) {
  return (
    <>
      {intentOptions.map((intent) => (
        <Progress key={intent} {...props} defaultValue={null} intent={intent}>
          <Progress.Label>{intent}</Progress.Label>
          <Progress.Track>
            <Progress.Range />
          </Progress.Track>
        </Progress>
      ))}
    </>
  )
}
