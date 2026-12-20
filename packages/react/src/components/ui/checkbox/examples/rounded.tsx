import { checkboxRecipe } from '@yaniverse/design/recipes'
import type { CheckboxProps } from '@yaniverse/react/components'
import { Checkbox } from '@yaniverse/react/components'

import { StoryGrid } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const intentOptions = getKeys(checkboxRecipe.variants.intent)
const roundedOptions = getKeys(checkboxRecipe.variants.rounded)

export default function Example(props: CheckboxProps) {
  return (
    <StoryGrid
      rows={{ name: 'intent', values: intentOptions }}
      cols={{ name: 'rounded', values: roundedOptions }}
      renderCell={(intent, rounded) => (
        <Checkbox {...props} intent={intent} rounded={rounded} defaultChecked>
          订阅通知
        </Checkbox>
      )}
    />
  )
}
