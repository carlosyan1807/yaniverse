import { checkboxRecipe } from '@yaniverse/design/recipes'
import type { CheckboxProps } from '@yaniverse/react/components'
import { Checkbox } from '@yaniverse/react/components'

import { getKeys } from '#/stories/utils.ts'

const intentOptions = getKeys(checkboxRecipe.variants.intent)

export default function Example(props: CheckboxProps) {
  return (
    <>
      {intentOptions.map((intent) => (
        <Checkbox.Group key={intent} intent={intent}>
          <Checkbox {...props} defaultChecked>
            选项一
          </Checkbox>
          <Checkbox {...props}>选项二</Checkbox>
          <Checkbox {...props} defaultChecked="indeterminate">
            选项三
          </Checkbox>
        </Checkbox.Group>
      ))}
    </>
  )
}
