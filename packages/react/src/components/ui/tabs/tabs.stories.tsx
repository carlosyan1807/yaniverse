import { expect, userEvent, waitFor, within } from 'storybook/test'

import { tabsRecipe } from '@yaniverse/design/recipes'
import { Tabs } from '@yaniverse/react/components'

import { StoryGrid } from '#/stories/components/index.ts'
import preview from '#/stories/config/preview.ts'
import { getVariantOptions } from '#/stories/utils.ts'

import BasicExample from './examples/basic.tsx'
import ControlledExample from './examples/controlled.tsx'
import DisabledExample from './examples/disabled.tsx'
import ScrollExample from './examples/scroll.tsx'

const orientations = ['horizontal', 'vertical'] as const

const variants = getVariantOptions(tabsRecipe.variants.variant)
const fits = getVariantOptions(tabsRecipe.variants.fit)
const indicatorFits = getVariantOptions(tabsRecipe.variants.indicatorFit)
const sizes = getVariantOptions(tabsRecipe.variants.size)
const roundedOptions = getVariantOptions(tabsRecipe.variants.rounded)

const meta = preview.meta({
  component: Tabs,
})

export const Basic = meta.story({ render: BasicExample })
export const Controlled = meta.story({ render: ControlledExample })
export const Disabled = meta.story({ render: DisabledExample })
export const Variants = meta.story({
  render: (args) => (
    <StoryGrid
      rows={{ name: 'variant', values: variants }}
      cols={{ name: 'orientation', values: orientations }}
      renderCell={(variant, orientation) => (
        <BasicExample className="h-56 w-96" {...args} variant={variant} orientation={orientation} />
      )}
    />
  ),
})
export const Fit = meta.story({
  render: (args) => (
    <StoryGrid
      rows={{ name: 'fit', values: fits }}
      cols={{ name: 'orientation', values: orientations }}
      renderCell={(fit, orientation) => (
        <BasicExample className="h-56 w-96" {...args} fit={fit} orientation={orientation} />
      )}
    />
  ),
})
export const IndicatorFit = meta.story({
  render: (args) => (
    <StoryGrid
      rows={{ name: 'indicatorFit', values: indicatorFits }}
      cols={{ name: 'orientation', values: orientations }}
      renderCell={(indicatorFit, orientation) => (
        <BasicExample className="h-56 w-96" {...args} indicatorFit={indicatorFit} orientation={orientation} />
      )}
    />
  ),
})
export const Sizes = meta.story({
  render: (args) => (
    <StoryGrid
      rows={{ name: 'size', values: sizes }}
      cols={{ name: 'orientation', values: orientations }}
      renderCell={(size, orientation) => (
        <BasicExample className="h-56 w-96" {...args} size={size} orientation={orientation} />
      )}
    />
  ),
})
export const Rounded = meta.story({
  render: (args) => (
    <StoryGrid
      rows={{ name: 'rounded', values: roundedOptions }}
      cols={{ name: 'orientation', values: orientations }}
      renderCell={(rounded, orientation) => (
        <BasicExample className="h-56 w-96" {...args} rounded={rounded} orientation={orientation} />
      )}
    />
  ),
})

export const Scroll = meta.story({
  render: ScrollExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const prev = canvas.getByRole('button', { name: 'Previous' })

    await userEvent.click(canvas.getByRole('button', { name: 'Next' }))
    await waitFor(() => expect(prev).toBeEnabled())

    const last = canvas.getAllByRole('tab', { name: 'Item 10' })[0]
    if (!last) throw new Error('last tab not found')
    await userEvent.click(last)
    await waitFor(() => expect(last).toHaveAttribute('data-selected'))
  },
})
