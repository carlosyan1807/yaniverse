import { focusRing } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type QrCodeVariantProps = VariantProps<typeof qrCodeRecipe>
export type QrCodeParts = RecipeParts<typeof qrCodeRecipe>

/** 空壳 recipe：slots 键 = anatomy parts 全集，暂无样式 */
export const qrCodeRecipe = tv({
  slots: {
    downloadTrigger: focusRing.pseudo.default,
    frame: '',
    overlay: '',
    pattern: '',
    root: '',
  },
})
