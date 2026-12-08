import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type PinInputVariantProps = VariantProps<typeof pinInputRecipe>
export type PinInputParts = RecipeParts<typeof pinInputRecipe>

export const pinInputRecipe = tv({
  defaultVariants: {},
  slots: {
    root: 'flex flex-col gap-1',
    label: 'text-sm font-medium text-ink',
    control: 'flex items-center gap-2',
    input:
      // 输入族焦点走 border（与 input/textarea 的 focus-within 同语言）；outline 只杀 UA 默认
      'h-10 w-10 rounded-md border border-edge bg-surface text-center text-ink outline-none focus-visible:border-primary',
  },
  variants: {},
})
