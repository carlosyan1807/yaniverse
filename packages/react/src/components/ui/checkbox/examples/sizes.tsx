import { checkboxRecipe } from '@yaniverse/design/recipes'
import type { CheckboxProps } from '@yaniverse/react/components'
import { Checkbox } from '@yaniverse/react/components'

import { StoryGrid } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const intentOptions = getKeys(checkboxRecipe.variants.intent)
const sizeOptions = getKeys(checkboxRecipe.variants.size)

export default function Example(props: CheckboxProps) {
  return (
    <StoryGrid
      rows={{ name: 'intent', values: intentOptions }}
      cols={{ name: 'size', values: sizeOptions }}
      renderCell={(intent, size) => (
        <Checkbox {...props} intent={intent} size={size} defaultChecked>
          订阅通知
        </Checkbox>
      )}
    />
  )
}
