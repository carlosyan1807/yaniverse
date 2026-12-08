import { focusRing } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type TimerVariantProps = VariantProps<typeof timerRecipe>
export type TimerParts = RecipeParts<typeof timerRecipe>

/** 空壳 recipe：slots 键 = anatomy parts 全集，暂无样式 */
export const timerRecipe = tv({
  slots: {
    actionTrigger: focusRing.pseudo.default,
    area: '',
    control: '',
    item: '',
    root: '',
    separator: '',
  },
})
