import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type ImageCropperVariantProps = VariantProps<typeof imageCropperRecipe>
export type ImageCropperParts = RecipeParts<typeof imageCropperRecipe>

/** 空壳 recipe：slots 键 = anatomy parts 全集，暂无样式 */
export const imageCropperRecipe = tv({
  slots: {
    grid: '',
    handle: '',
    image: '',
    root: '',
    selection: '',
    viewport: '',
  },
})
