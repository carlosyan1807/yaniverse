import { textareaRecipe } from '@yaniverse/design/recipes'
import type { TextareaProps } from '@yaniverse/react/components'
import { Textarea } from '@yaniverse/react/components'

import { getKeys } from '#/stories/utils.ts'

const sizeOptions = getKeys(textareaRecipe.variants.size)

export default function Example(props: TextareaProps) {
  return (
    <>
      {sizeOptions.map((size) => (
        <Textarea key={size} {...props} size={size} placeholder={`size: ${String(size)}`} />
      ))}
    </>
  )
}
