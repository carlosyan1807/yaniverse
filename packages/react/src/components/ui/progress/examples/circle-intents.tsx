import { progressRecipe } from '@yaniverse/design/recipes'
import type { ProgressProps } from '@yaniverse/react/components'
import { Progress } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const intentOptions = getKeys(progressRecipe.variants.intent)

export default function Example(props: ProgressProps) {
  return (
    <StoryRow className="items-end">
      {intentOptions.map((intent) => (
        <Progress key={intent} {...props} intent={intent} value={60}>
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
