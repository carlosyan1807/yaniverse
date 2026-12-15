import { dividerRecipe } from '@yaniverse/design/recipes'
import type { DividerProps } from '@yaniverse/react/components'
import { Divider } from '@yaniverse/react/components'

import { getKeys } from '#/stories/utils.ts'

const positionOptions = getKeys(dividerRecipe.variants.contentPosition)

export default function Example(props: DividerProps) {
  return (
    <>
      {positionOptions.map((contentPosition) => (
        <Divider key={contentPosition} {...props} contentPosition={contentPosition}>
          {contentPosition}
        </Divider>
      ))}
    </>
  )
}
