import { chipRecipe } from '@yaniverse/design/recipes'
import { Chip } from '@yaniverse/react/components'

import { StoryGrid } from '#/stories/components/index.ts'
import preview from '#/stories/config/preview.ts'
import { getVariantOptions } from '#/stories/utils.ts'

import BasicExample from './examples/basic.tsx'
import ClosableExample from './examples/closable.tsx'
import SizesExample from './examples/sizes.tsx'
import TranslationsExample from './examples/translations.tsx'

const variants = getVariantOptions(chipRecipe.variants.variant)
const intents = getVariantOptions(chipRecipe.variants.intent)

const meta = preview.meta({
  component: Chip,
})

export const Basic = meta.story({ render: BasicExample })
export const Sizes = meta.story({ render: SizesExample })
export const Closable = meta.story({ render: ClosableExample })
export const Translations = meta.story({ render: TranslationsExample })
export const Variants = meta.story({
  render: (args) => (
    <StoryGrid
      rows={{ name: 'variant', values: variants }}
      cols={{ name: 'intent', values: intents }}
      renderCell={(variant, intent) => <BasicExample {...args} variant={variant} intent={intent} />}
    />
  ),
})
