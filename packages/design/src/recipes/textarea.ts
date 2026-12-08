import { field, focusRing, labelBase } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type TextareaVariantProps = VariantProps<typeof textareaRecipe>
export type TextareaParts = RecipeParts<typeof textareaRecipe>
export const textareaRecipe = tv({
  defaultVariants: { variant: 'outline', size: 'md', rounded: 'md', resize: false },
  slots: {
    root: 'flex w-full flex-col gap-1.5',
    label: labelBase,
    control: [
      'relative flex',
      'outline-2 -outline-offset-1 outline-transparent',
      'has-[textarea:disabled]:opacity-42',
      'has-[textarea:focus-visible]:outline-edge-hover',
      'has-[textarea[aria-invalid=true]]:outline-danger',
      'has-[textarea[aria-invalid=true]]:outline-1',
      'has-[textarea[aria-invalid=true]:focus-visible]:outline-2',
      field.inGroup,
    ],
    textarea: [field.text, 'px-3 py-2 pe-10 pb-6'],
    copyTrigger: [
      'absolute top-2 right-2 flex size-6 shrink-0 items-center justify-center rounded-sm text-ink-dim transition-colors hover:bg-ui hover:text-ink',
      focusRing.pseudo.tight,
    ],
    count: 'pointer-events-none absolute right-3 bottom-2 text-xs text-ink-dim tabular-nums data-exceeded:text-danger',
  },
  variants: {
    /** 外框外观，控制背景与边框的组合。 */
    variant: {
      outline: { control: field.box.outline },
      subtle: { control: field.box.subtle },
    },
    /** 尺寸，控制输入框最小高度与字号。 */
    size: {
      sm: { textarea: 'min-h-16 text-sm' },
      md: { textarea: 'min-h-24 text-sm' },
      lg: { textarea: 'min-h-32 text-base' },
    },
    /** 外框圆角。 */
    rounded: {
      none: { control: 'rounded-none' },
      xs: { control: 'rounded-xs' },
      sm: { control: 'rounded-sm' },
      md: { control: 'rounded-md' },
      lg: { control: 'rounded-lg' },
      xl: { control: 'rounded-xl' },
    },
    /** 是否允许用户纵向调整输入框高度。 */
    resize: {
      true: { textarea: 'resize-y' },
      false: { textarea: 'resize-none' },
    },
  },
})
