import { focusRing } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type SwapVariantProps = VariantProps<typeof swapRecipe>
export type SwapParts = RecipeParts<typeof swapRecipe>

/** 空壳 recipe：slots 键 = anatomy parts 全集，暂无样式 */
export const swapRecipe = tv({
  slots: {
    indicator: '',
    // root 即开关本体（checkbox 语义的按钮），焦点环落本体
    root: focusRing.pseudo.default,
  },
})
