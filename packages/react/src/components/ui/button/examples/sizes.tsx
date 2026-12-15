import { buttonRecipe } from '@yaniverse/design/recipes'
import type { ButtonProps } from '@yaniverse/react/components'
import { Button, IconButton } from '@yaniverse/react/components'

import { IconSettings } from '#/components/icons/index.ts'

const sizes = Object.keys(buttonRecipe.variants.size) as ButtonProps['size'][]

export default function Example() {
  return (
    <div className="flex flex-col items-start gap-2">
      <div className="flex flex-wrap items-center gap-2">
        {sizes.map((size) => (
          <Button key={size} size={size}>
            {size}
          </Button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {sizes.map((size) => (
          <IconButton key={size} size={size} aria-label={size}>
            <IconSettings />
          </IconButton>
        ))}
      </div>
    </div>
  )
}
