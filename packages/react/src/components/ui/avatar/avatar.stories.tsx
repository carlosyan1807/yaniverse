import { avatarRecipe } from '@yaniverse/design/recipes'
import { Avatar } from '@yaniverse/react/components'

import { StoryGrid } from '#/stories/components/index.ts'
import preview from '#/stories/config/preview.ts'
import { getVariantOptions } from '#/stories/utils.ts'

import BasicExample from './examples/basic.tsx'
import FallbackExample from './examples/fallback.tsx'
import GroupExample from './examples/group.tsx'
import LoadingExample from './examples/loading.tsx'
import OnSurfaceExample from './examples/on-surface.tsx'
import SizeExample from './examples/sizes.tsx'

const variants = getVariantOptions(avatarRecipe.variants.variant)
const intents = getVariantOptions(avatarRecipe.variants.intent)

const meta = preview.meta({
  component: Avatar,
})

export const Basic = meta.story({ render: BasicExample })
export const Sizes = meta.story({ render: SizeExample })
export const Variants = meta.story({
  render: (args) => (
    <StoryGrid
      rows={{ name: 'variant', values: variants }}
      cols={{ name: 'intent', values: intents }}
      renderCell={(variant, intent) => <Avatar fallback="John Doe" {...args} variant={variant} intent={intent} />}
    />
  ),
})
export const Fallback = meta.story({ render: FallbackExample })
export const Loading = meta.story({ render: LoadingExample })
export const Group = meta.story({ render: GroupExample })
export const OnSurface = meta.story({ render: OnSurfaceExample })
