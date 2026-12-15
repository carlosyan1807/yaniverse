import { progressRecipe } from '@yaniverse/design/recipes'
import type { ProgressProps } from '@yaniverse/react/components'
import { Progress } from '@yaniverse/react/components'

import { getKeys } from '#/stories/utils.ts'

const sizeOptions = getKeys(progressRecipe.variants.size)

export default function Example(props: ProgressProps) {
  return (
    <>
      {sizeOptions.map((size) => (
        <Progress key={size} {...props} size={size} value={60}>
          <Progress.Label>{size}</Progress.Label>
          <Progress.Track>
            <Progress.Range />
          </Progress.Track>
        </Progress>
      ))}
    </>
  )
}
