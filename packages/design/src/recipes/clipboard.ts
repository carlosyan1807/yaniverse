import { focusRing } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type ClipboardVariantProps = VariantProps<typeof clipboardRecipe>
export type ClipboardParts = RecipeParts<typeof clipboardRecipe>

/** 空壳 recipe：slots 键 = anatomy parts 全集，暂无样式 */
export const clipboardRecipe = tv({
  slots: {
    control: '',
    indicator: '',
    input: '',
    label: '',
    root: '',
    trigger: focusRing.pseudo.default,
    valueText: '',
  },
})
