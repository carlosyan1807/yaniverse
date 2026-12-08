import { focusRing } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type FileUploadVariantProps = VariantProps<typeof fileUploadRecipe>
export type FileUploadParts = RecipeParts<typeof fileUploadRecipe>

/** 空壳 recipe：slots 键 = anatomy parts 全集，暂无样式 */
export const fileUploadRecipe = tv({
  slots: {
    clearTrigger: focusRing.pseudo.tight,
    dropzone: '',
    item: '',
    itemDeleteTrigger: focusRing.pseudo.tight,
    itemGroup: '',
    itemName: '',
    itemPreview: '',
    itemPreviewImage: '',
    itemSizeText: '',
    label: '',
    root: '',
    trigger: focusRing.pseudo.default,
  },
})
