import { buttonRecipe } from '@yaniverse/design/recipes'
import type { ButtonProps } from '@yaniverse/react/components'
import { IconButton } from '@yaniverse/react/components'

import { IconSettings } from '#/components/icons/index.ts'

const variants = Object.keys(buttonRecipe.variants.variant) as ButtonProps['variant'][]
const intents = Object.keys(buttonRecipe.variants.intent) as ButtonProps['intent'][]

export default function Example() {
  return (
    <div className="flex flex-col gap-4">
      {variants.map((variant) => (
        <div key={variant} className="flex items-center gap-2">
          {intents.map((intent) => (
            <IconButton key={intent} variant={variant} intent={intent} aria-label={`${variant}/${intent}`}>
              <IconSettings />
            </IconButton>
          ))}
        </div>
      ))}
    </div>
  )
}
