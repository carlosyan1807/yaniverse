import { expect, userEvent, within } from 'storybook/test'

import { buttonRecipe } from '@yaniverse/design/recipes'
import { Button } from '@yaniverse/react/components'

import { StoryGrid } from '#/stories/components/index.ts'
import preview from '#/stories/config/preview.ts'
import { getVariantOptions } from '#/stories/utils.ts'

import BasicExample from './examples/basic.tsx'
import ClickResolvedExample from './examples/click-resolved.tsx'
import ContentAndStatesExample from './examples/content-and-states.tsx'
import GlobalRippleExample from './examples/global-ripple.tsx'
import IconButtonStatesExample from './examples/icon-button-states.tsx'
import IconButtonsExample from './examples/icon-buttons.tsx'
import LoadingLayoutExample from './examples/loading-layout.tsx'
import RaisedRippleExample from './examples/raised-ripple.tsx'
import RoundedExample from './examples/rounded.tsx'
import SizeExample from './examples/sizes.tsx'

const variants = getVariantOptions(buttonRecipe.variants.variant)
const intents = getVariantOptions(buttonRecipe.variants.intent)

const meta = preview.meta({
  component: Button,
})

export const Basic = meta.story({ render: BasicExample })
export const Variants = meta.story({
  render: (args) => (
    <StoryGrid
      rows={{ name: 'variant', values: variants }}
      cols={{ name: 'intent', values: intents }}
      renderCell={(variant, intent) => <BasicExample {...args} variant={variant} intent={intent} />}
    />
  ),
})
export const Rounded = meta.story({ render: RoundedExample })
export const Sizes = meta.story({ render: SizeExample })
export const ContentAndStates = meta.story({
  render: ContentAndStatesExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const noRipple = canvas.getByRole('button', { name: 'No ripple' })
    await userEvent.click(noRipple)
    await expect(noRipple.querySelector('[data-press-effect-root]')).toBeNull()
  },
})
export const ClickResolved = meta.story({ render: ClickResolvedExample })
export const IconButtons = meta.story({ render: IconButtonsExample })
export const IconButtonStates = meta.story({
  render: IconButtonStatesExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const noRipple = canvas.getByRole('button', { name: 'No ripple' })
    await userEvent.click(noRipple)
    await expect(noRipple.querySelector('[data-press-effect-root]')).toBeNull()
  },
})
export const GlobalRipple = meta.story({
  render: GlobalRippleExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const follow = canvas.getByRole('button', { name: 'Follow global' })
    await userEvent.click(follow)
    await expect(follow.querySelector('[data-press-effect-root]')).toBeNull()
    const explicit = canvas.getByRole('button', { name: 'Explicit on' })
    await userEvent.click(explicit)
    await expect(explicit.querySelector('[data-press-effect-root]')).not.toBeNull()
  },
})
export const RaisedRipple = meta.story({
  render: RaisedRippleExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const silent = canvas.getByRole('button', { name: 'Silent by default' })
    await userEvent.click(silent)
    await expect(silent.querySelector('[data-press-effect-root]')).toBeNull()
    const explicit = canvas.getByRole('button', { name: 'Explicit on' })
    await userEvent.click(explicit)
    await expect(explicit.querySelector('[data-press-effect-root]')).not.toBeNull()
    const global = canvas.getByRole('button', { name: 'Global on' })
    await userEvent.click(global)
    await expect(global.querySelector('[data-press-effect-root]')).not.toBeNull()
  },
})
export const LoadingLayout = meta.story({ render: LoadingLayoutExample })
