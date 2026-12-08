import { focusRing, intent } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type CheckboxVariantProps = VariantProps<typeof checkboxRecipe>
export type CheckboxParts = RecipeParts<typeof checkboxRecipe>

export const checkboxRecipe = tv({
  defaultVariants: { intent: 'neutral', size: 'md', rounded: 'md' },
  slots: {
    root: [
      'group/checkbox relative inline-flex shrink-0 items-center justify-start gap-2 align-middle',
      'not-data-disabled:cursor-pointer',
      'disabled:dimmed',
    ],
    control: [
      'flex shrink-0 items-center justify-center',
      'border-2 bg-transparent data-invalid:border-danger',
      focusRing.data.default,
      'transition-colors',
    ],
    group: 'flex gap-2',
    indicator: 'flex shrink-0 items-center justify-center text-[0.875em] text-current',
    label: 'truncate data-invalid:text-danger',
  },
  variants: {
    /**
     * 语义意图，控制选中状态的色系。
     */
    intent: {
      neutral: {
        control: [intent.checked.neutral, 'data-[state=unchecked]:bg-ui'],
      },
      primary: {
        control: [intent.checked.primary, 'data-[state=unchecked]:bg-primary-ui'],
      },
      info: {
        control: [intent.checked.info, 'data-[state=unchecked]:bg-info-ui'],
      },
      success: {
        control: [intent.checked.success, 'data-[state=unchecked]:bg-success-ui'],
      },
      warning: {
        control: [intent.checked.warning, 'data-[state=unchecked]:bg-warning-ui'],
      },
      danger: {
        control: [intent.checked.danger, 'data-[state=unchecked]:bg-danger-ui'],
      },
    },
    /**
     * 尺寸，控制控件大小与字号。
     */
    size: {
      sm: { control: 'size-4 text-xs' },
      md: { control: 'size-5 text-sm' },
      lg: { control: 'size-6 text-base' },
    },
    /**
     * 圆角，控制控件边角圆润程度。
     */
    rounded: {
      none: { control: 'rounded-none' },
      sm: { control: 'rounded-sm' },
      md: { control: 'rounded-md' },
      lg: { control: 'rounded-lg' },
      full: { control: 'rounded-full' },
    },
  },
})
