import { tooltipRecipe } from '@yaniverse/design/recipes'
import type { TooltipProps } from '@yaniverse/react/components'
import { Button, Tooltip } from '@yaniverse/react/components'

import { StoryGrid } from '#/stories/components/index.ts'
import { getVariantOptions } from '#/stories/utils.ts'

const intentOptions = getVariantOptions(tooltipRecipe.variants.intent)
const variantOptions = getVariantOptions(tooltipRecipe.variants.variant)

export default function Example(props: TooltipProps) {
  return (
    <StoryGrid
      rows={{ name: 'variant', values: variantOptions }}
      cols={{ name: 'intent', values: intentOptions }}
      renderCell={(variant, intent) => (
        <Tooltip {...props} variant={variant} intent={intent} content="✨提示内容">
          <Button variant="subtle" intent="neutral">
            {variant}/{intent}
          </Button>
        </Tooltip>
      )}
    />
  )
}
