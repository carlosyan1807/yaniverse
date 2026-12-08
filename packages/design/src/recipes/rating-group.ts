import { focusRing } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type RatingGroupVariantProps = VariantProps<typeof ratingGroupRecipe>
export type RatingGroupParts = RecipeParts<typeof ratingGroupRecipe>

export const ratingGroupRecipe = tv({
  defaultVariants: {},
  slots: {
    root: 'flex flex-col gap-1',
    label: 'text-sm font-medium text-ink',
    control: 'flex items-center gap-1',
    // 星级是 roving 焦点按钮组：hover/选中走 text 色，键盘焦点走紧凑环
    item: ['cursor-pointer text-edge data-highlighted:text-on-warning', focusRing.pseudo.tight],
  },
  variants: {},
})
