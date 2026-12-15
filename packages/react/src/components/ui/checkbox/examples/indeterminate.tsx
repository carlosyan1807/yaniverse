import { checkboxRecipe } from '@yaniverse/design/recipes'
import type { CheckboxProps } from '@yaniverse/react/components'
import { Checkbox } from '@yaniverse/react/components'

import { getKeys } from '#/stories/utils.ts'

const intentOptions = getKeys(checkboxRecipe.variants.intent)

export default function Example(props: CheckboxProps) {
  return (
    <>
      {intentOptions.map((intent) => (
        <Checkbox key={intent} {...props} intent={intent}>
          订阅通知
        </Checkbox>
      ))}
    </>
  )
}
