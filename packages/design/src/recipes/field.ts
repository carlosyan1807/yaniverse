import { labelBase } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type FieldVariantProps = VariantProps<typeof fieldRecipe>
export type FieldParts = RecipeParts<typeof fieldRecipe>

export const fieldRecipe = tv({
  defaultVariants: { orientation: 'vertical' },
  slots: {
    root: 'w-full min-w-0',
    label: labelBase,
    helperText: 'text-sm text-ink-dim',
    errorText: 'text-sm text-danger',
    requiredIndicator: 'ms-0.5 text-danger',
    input: '',
    textarea: '',
    select: '',
    item: '',
  },
  variants: {
    /** 字段布局方向，控制标签与输入控件的排布。 */
    orientation: {
      vertical: {
        root: 'flex flex-col gap-1.5',
      },
      horizontal: {
        // 纯 CSS grid 自闭环：label 占首列，其余直系子元素一律钉第二列——版式
        // 知识收进 recipe 根，不依赖各槽逐个带 col-start（input/组/自定义
        // children 同规则，label 缺席亦成立）；列宽经 --field-label-w 弹性覆盖
        root: 'grid grid-cols-[var(--field-label-w,9rem)_minmax(0,1fr)] items-start gap-x-4 gap-y-1.5 [&>*:not([data-scope="field"][data-part="label"])]:col-start-2',
        label: 'flex min-h-9 items-center',
      },
    },
  },
})
