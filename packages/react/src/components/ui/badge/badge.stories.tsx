import { badgeRecipe } from '@yaniverse/design/recipes'
import { Badge, IconBell } from '@yaniverse/react/components'

import { HostEl, HostWidget, StoryGrid, StoryRow, withDock } from '#/stories/components/index.ts'
import preview from '#/stories/config/preview.ts'
import { getVariantOptions } from '#/stories/utils.ts'

const intentOptions = getVariantOptions(badgeRecipe.variants.intent)
const variantOptions = getVariantOptions(badgeRecipe.variants.variant)
const placementOptions = getVariantOptions(badgeRecipe.variants.placement)

const meta = preview.meta({
  component: Badge,
  decorators: [withDock(<HostWidget />)],
  render: (args) => (
    <StoryRow>
      <Badge.Root>
        <HostEl />
        <Badge {...args}>5</Badge>
      </Badge.Root>
      <Badge.Root>
        <HostEl />
        <Badge placement="bottom-start" intent="success" {...args}>
          New
        </Badge>
      </Badge.Root>
      <Badge.Root intent="info" placement="bottom-end">
        <HostEl />
        <Badge {...args}>
          <IconBell className="size-3.5" />
        </Badge>
      </Badge.Root>
      <Badge.Root>
        <HostEl />
        <Badge intent="warning" {...args} />
      </Badge.Root>
    </StoryRow>
  ),
})

export const Basic = meta.story()

export const HostRelative = meta.story({
  render: (args) => (
    <StoryRow>
      <HostEl className="relative">
        <Badge {...args}>5</Badge>
      </HostEl>
      <HostEl className="relative">
        <Badge placement="bottom-start" intent="success" {...args}>
          New
        </Badge>
      </HostEl>
      <HostEl className="relative">
        <Badge intent="info" placement="bottom-end" {...args}>
          <IconBell className="size-3.5" />
        </Badge>
      </HostEl>
      <HostEl className="relative">
        <Badge intent="warning" {...args} />
      </HostEl>
    </StoryRow>
  ),
})

export const Variants = meta.story({
  render: (args) => (
    <StoryGrid
      cols={{ name: 'intent', values: intentOptions }}
      rows={{ name: 'variant', values: variantOptions }}
      renderCell={(variant, intent) => (
        <HostEl className="relative">
          <Badge {...args} variant={variant} intent={intent}>
            9+
          </Badge>
        </HostEl>
      )}></StoryGrid>
  ),
})

export const Dot = meta.story({
  render: (args) => (
    <StoryRow>
      <Badge.Root>
        <HostEl />
        <Badge.Content {...args} />
      </Badge.Root>
      <Badge.Root>
        <HostEl />
        <Badge.Content dot {...args}>
          5
        </Badge.Content>
      </Badge.Root>
    </StoryRow>
  ),
})
export const Placements = meta.story({
  render: (args) => (
    <StoryRow
      values={placementOptions}
      renderItem={(placement) => (
        <Badge.Root>
          <HostEl />
          <Badge.Content {...args} placement={placement}>
            <IconBell className="size-3.5" />
          </Badge.Content>
        </Badge.Root>
      )}
    />
  ),
})
export const Hidden = meta.story({ args: { visible: false } })
