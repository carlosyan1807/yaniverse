import { focusRing } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type AngleSliderVariantProps = VariantProps<typeof angleSliderRecipe>
export type AngleSliderParts = RecipeParts<typeof angleSliderRecipe>

/** 空壳 recipe：slots 键 = anatomy parts 全集，暂无样式 */
export const angleSliderRecipe = tv({
  slots: {
    control: '',
    label: '',
    marker: '',
    markerGroup: '',
    root: '',
    // thumb 是滑块焦点柄（slider thumb 同构），走紧凑环
    thumb: focusRing.pseudo.tight,
    track: '',
    valueText: '',
  },
})
