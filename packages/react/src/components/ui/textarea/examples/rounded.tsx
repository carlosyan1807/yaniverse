import { textareaRecipe } from '@yaniverse/design/recipes'
import type { TextareaProps } from '@yaniverse/react/components'
import { Textarea } from '@yaniverse/react/components'

import { getKeys } from '#/stories/utils.ts'

const roundedOptions = getKeys(textareaRecipe.variants.rounded)

export default function Example(props: TextareaProps) {
  return (
    <>
      {roundedOptions.map((rounded) => (
        <Textarea key={rounded} {...props} rounded={rounded} placeholder={`rounded: ${String(rounded)}`} />
      ))}
    </>
  )
}
