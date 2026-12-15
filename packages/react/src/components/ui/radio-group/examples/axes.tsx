import { radioGroupRecipe } from '@yaniverse/design/recipes'
import type { RadioGroupProps } from '@yaniverse/react/components'
import { RadioGroup } from '@yaniverse/react/components'

import { getKeys } from '#/stories/utils.ts'

const intentOptions = getKeys(radioGroupRecipe.variants.intent)
const sizeOptions = getKeys(radioGroupRecipe.variants.size)

export default function Example(props: RadioGroupProps) {
  return (
    <>
      {intentOptions.map((intent) =>
        sizeOptions.map((size) => (
          <RadioGroup key={`${intent}-${size}`} {...props} intent={intent} size={size} defaultValue="a">
            <RadioGroup.Label>
              {intent}/{size}
            </RadioGroup.Label>
            <RadioGroup.Item value="a">
              <RadioGroup.ItemControl />
              <RadioGroup.ItemText>选项一</RadioGroup.ItemText>
            </RadioGroup.Item>
            <RadioGroup.Item value="b">
              <RadioGroup.ItemControl />
              <RadioGroup.ItemText>选项二</RadioGroup.ItemText>
            </RadioGroup.Item>
          </RadioGroup>
        )),
      )}
    </>
  )
}
