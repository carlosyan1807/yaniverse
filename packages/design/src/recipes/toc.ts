import { focusRing } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type TocVariantProps = VariantProps<typeof tocRecipe>
export type TocParts = RecipeParts<typeof tocRecipe>

/** 空壳 recipe：slots 键 = anatomy parts 全集，暂无样式 */
export const tocRecipe = tv({
  slots: {
    content: '',
    indicator: '',
    item: '',
    link: focusRing.pseudo.default,
    list: '',
    nav: '',
    root: '',
    title: '',
  },
})
