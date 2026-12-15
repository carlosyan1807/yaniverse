import { progressRecipe } from '@yaniverse/design/recipes'
import type { ProgressProps } from '@yaniverse/react/components'
import { Progress } from '@yaniverse/react/components'

import { getKeys } from '#/stories/utils.ts'

// tv 对 string key 混 false key 推导出 "static" | "animate" | "false"（字符串），直通即可
const stripedOptions = getKeys(progressRecipe.variants.striped)

export default function Example(props: ProgressProps) {
  return (
    <>
      {stripedOptions.map((striped) => (
        <Progress key={String(striped)} {...props} striped={striped} value={60}>
          <Progress.Label>{String(striped)}</Progress.Label>
          <Progress.Track>
            <Progress.Range />
          </Progress.Track>
        </Progress>
      ))}
    </>
  )
}
