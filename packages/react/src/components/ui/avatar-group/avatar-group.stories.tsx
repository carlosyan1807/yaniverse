import { avatarGroupRecipe } from '@yaniverse/design/recipes'
import { AvatarGroup } from '@yaniverse/react/components'

import { AvatarWithShowImage, ShowImageWidget, StoryGrid, StoryRow, withDock } from '#/stories/components/index.ts'
import preview from '#/stories/config/preview.ts'
import { getVariantOptions } from '#/stories/utils.ts'

const stackOrderOptions = getVariantOptions(avatarGroupRecipe.variants.stackOrder)
const overlapOptions = getVariantOptions(avatarGroupRecipe.variants.overlap)
const seamOptions = getVariantOptions(avatarGroupRecipe.variants.seam)
const variantOptions = getVariantOptions(avatarGroupRecipe.variants.variant)
const intentOptions = getVariantOptions(avatarGroupRecipe.variants.intent)
const sizeOptions = getVariantOptions(avatarGroupRecipe.variants.size)

const IMAGE_HOST = 'https://images.unsplash.com/'
const IMAGE_PARAMS = '?w=192&h=192&fit=crop'
const users = [
  { id: 1, name: 'Jane Cooper', image: 'photo-1534528741775-53994a69daeb' },
  { id: 2, name: 'Petter Smith', image: 'photo-1507003211169-0a1dd7228f2d' },
  { id: 3, name: 'Alex Johnson', image: 'photo-1494790108377-be9c29b29330' },
  { id: 4, name: 'Tom Williams', image: 'photo-1500648767791-00dcc994a43e' },
  { id: 5, name: 'Sophia Davis', image: 'photo-1438761681033-6461ffad8d80' },
] as const

const renderAvatars = () =>
  users.map((user) => (
    <AvatarWithShowImage key={user.id} src={`${IMAGE_HOST}${user.image}${IMAGE_PARAMS}`} fallback={user.name} />
  ))

const meta = preview.meta({
  decorators: [withDock(<ShowImageWidget />)],
  component: AvatarGroup,
  args: { children: renderAvatars() },
})

export const Basic = meta.story()
export const Overflow = meta.story({ args: { max: 3, total: 12 } })
export const CustomCount = meta.story({
  args: { max: 3, total: 6 },
  render: (args) => (
    <AvatarGroup max={3} total={6} {...args}>
      {renderAvatars()}
      <AvatarGroup.Count asChild>
        {(state) => (
          <button
            type="button"
            className="cursor-pointer text-xs hover:bg-ui-hover active:bg-ui-active"
            onClick={() => alert('查看全部成员')}>
            其余 {state.remaining} 人
          </button>
        )}
      </AvatarGroup.Count>
    </AvatarGroup>
  ),
})

export const Sizes = meta.story({
  render: (args) => (
    <StoryRow
      orientation="vertical"
      values={sizeOptions}
      renderItem={(size) => <AvatarGroup {...args} size={size} />}
    />
  ),
})

export const StackOrder = meta.story({
  render: (args) => (
    <StoryRow
      orientation="vertical"
      values={stackOrderOptions}
      renderItem={(stackOrder) => <AvatarGroup {...args} stackOrder={stackOrder} />}
    />
  ),
})

export const Overlap = meta.story({
  render: (args) => (
    <StoryRow
      orientation="vertical"
      values={overlapOptions}
      renderItem={(overlap) => <AvatarGroup {...args} overlap={overlap} />}
    />
  ),
})

export const SeamWidth = meta.story({
  render: (args) => (
    <StoryRow
      orientation="vertical"
      values={seamOptions}
      renderItem={(seam) => <AvatarGroup {...args} seam={seam} />}
    />
  ),
})

export const Variants = meta.story({
  args: { max: 3 },
  render: (args) => (
    <StoryGrid
      cols={{ name: 'intent', values: intentOptions }}
      rows={{ name: 'variant', values: variantOptions }}
      renderCell={(variant, intent) => <AvatarGroup {...args} variant={variant} intent={intent} />}
    />
  ),
})

export const OnSurface = meta.story({
  render: (args) => (
    <div className="flex flex-col gap-6 bg-surface p-6">
      <AvatarGroup {...args} className="[--avatar-group-seam-color:var(--color-surface)]" />
    </div>
  ),
})
