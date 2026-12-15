import { textareaRecipe } from '@yaniverse/design/recipes'
import type { TextareaProps } from '@yaniverse/react/components'
import { Textarea } from '@yaniverse/react/components'

import { getKeys } from '#/stories/utils.ts'

const variantOptions = getKeys(textareaRecipe.variants.variant)

export default function Example(props: TextareaProps) {
  return (
    <>
      {variantOptions.map((variant) => (
        <Textarea key={variant} {...props} variant={variant} placeholder={`variant: ${String(variant)}`} />
      ))}
    </>
  )
}
