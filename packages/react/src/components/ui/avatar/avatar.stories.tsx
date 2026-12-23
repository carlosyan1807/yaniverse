import { avatarRecipe } from '@yaniverse/design/recipes'
import { Avatar, IconUser, Skeleton, Spinner } from '@yaniverse/react/components'

import { AvatarWithShowImage, ShowImageWidget, StoryAxis, StoryGrid, withDock } from '#/stories/components/index.ts'
import preview from '#/stories/config/preview.ts'
import { getVariantOptions } from '#/stories/utils.ts'

const variants = getVariantOptions(avatarRecipe.variants.variant)
const intents = getVariantOptions(avatarRecipe.variants.intent)
const sizeOptions = getVariantOptions(avatarRecipe.variants.size)

const meta = preview.meta({
  component: Avatar,
  decorators: [withDock(<ShowImageWidget />)],
  args: {
    src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=192&h=192&fit=crop',
    fallback: 'John Doe',
  },
  render: (args) => <AvatarWithShowImage {...args} />,
})

export const Basic = meta.story()

export const Sizes = meta.story({
  render: (args) => (
    <StoryAxis
      values={sizeOptions}
      orientation="horizontal"
      renderItem={(size) => <AvatarWithShowImage {...args} size={size} />}
    />
  ),
})

export const Variants = meta.story({
  render: (args) => (
    <StoryGrid
      rows={{ name: 'variant', values: variants }}
      cols={{ name: 'intent', values: intents }}
      renderCell={(variant, intent) => <AvatarWithShowImage {...args} variant={variant} intent={intent} />}
    />
  ),
})

export const Fallback = meta.story({
  parameters: { storyDock: false },
  args: { src: '' },
  render: (args) => (
    <div className="flex gap-3">
      <Avatar {...args} fallback="John Doe" />
      <Avatar {...args} fallback={<IconUser />} />
      <Avatar {...args} fallback="🚀 Rocket" />
      <Avatar {...args} fallback="John Doe" initials={{ maxLength: 1 }} />
      <Avatar {...args} fallback="John Doe" initials={{ separator: '.' }} />
      <Avatar {...args} fallback="John Doe" initials={false} />
    </div>
  ),
})

export const Loading = meta.story({
  parameters: { storyDock: false },
  args: { src: '' },
  render: (args) => (
    <div className="flex gap-3">
      <Avatar {...args}>
        <Avatar.Fallback delayMs={3000}>John Doe</Avatar.Fallback>
      </Avatar>
      <Avatar {...args}>
        <Avatar.Fallback loadingIndicator={<Spinner />}>John Doe</Avatar.Fallback>
      </Avatar>
      <Avatar {...args}>
        <Avatar.Fallback loadingIndicator={<Skeleton variant="shimmer" className="size-full" />}>
          John Doe
        </Avatar.Fallback>
      </Avatar>
      <Avatar {...args} fallback="John Doe" loadingIndicator={null} />
    </div>
  ),
})
