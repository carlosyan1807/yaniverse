import { focusRing, overlay } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type NavigationMenuVariantProps = VariantProps<typeof navigationMenuRecipe>
export type NavigationMenuParts = RecipeParts<typeof navigationMenuRecipe>

export const navigationMenuRecipe = tv({
  defaultVariants: {},
  slots: {
    root: 'relative flex',
    list: 'flex items-center gap-1',
    item: '',
    trigger: [
      'inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-ink hover:bg-surface',
      focusRing.pseudo.default,
    ],
    content: 'p-3',
    link: ['block rounded-md px-3 py-1.5 text-ink hover:bg-surface', focusRing.pseudo.default],
    indicator: '',
    arrow: overlay.arrowSize,
    itemIndicator: '',
    viewport: 'rounded-md border border-edge bg-surface shadow-md',
    viewportPositioner: overlay.zContent,
  },
  variants: {},
})
