import { focusRing } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type SignaturePadVariantProps = VariantProps<typeof signaturePadRecipe>
export type SignaturePadParts = RecipeParts<typeof signaturePadRecipe>

/** 空壳 recipe：slots 键 = anatomy parts 全集，暂无样式 */
export const signaturePadRecipe = tv({
  slots: {
    clearTrigger: focusRing.pseudo.default,
    control: '',
    guide: '',
    label: '',
    root: '',
    segment: '',
    segmentPath: '',
  },
})
