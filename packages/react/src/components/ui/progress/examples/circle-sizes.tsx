import { progressRecipe } from '@yaniverse/design/recipes'
import type { ProgressProps } from '@yaniverse/react/components'
import { Progress } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const sizeOptions = getKeys(progressRecipe.variants.size)

export default function Example(props: ProgressProps) {
  return (
    <StoryRow className="items-end">
      {sizeOptions.map((size) => (
        <Progress key={size} {...props} size={size} value={60}>
          <Progress.CircleContainer>
            <Progress.Circle>
              <Progress.CircleTrack />
              <Progress.CircleRange />
            </Progress.Circle>
            <Progress.ValueText />
          </Progress.CircleContainer>
        </Progress>
      ))}
    </StoryRow>
  )
}
