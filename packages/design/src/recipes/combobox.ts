import { field, labelBase, motion, overlay, scrollbar } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import { optionRowSizeVariants, optionRowSlots } from './listbox.ts'
import type { RecipeParts } from './types.ts'

export type ComboboxVariantProps = VariantProps<typeof comboboxRecipe>
export type ComboboxParts = RecipeParts<typeof comboboxRecipe>

export const comboboxRecipe = tv({
  defaultVariants: { variant: 'outline', size: 'md', rounded: 'md' },
  slots: {
    root: 'flex w-full flex-col gap-1',
    label: labelBase,
    control: ['flex w-full items-center transition-colors', field.boxState, field.inGroup],
    input: [field.text, 'not-first:ps-0 not-last:pe-0'],
    leading: field.decor,
    trigger: field.trigger,
    clearTrigger: field.trigger,
    trailing: field.decor,
    indicatorGroup: 'flex items-center gap-1',
    // positioner 的 z-index 由 zag 以 inline 注入（`z-index: var(--z-index)`），recipe 不写
    positioner: '',
    content: [
      overlay.zContent,
      overlay.transformOrigin,
      motion.open.fade,
      motion.open.zoom,
      'max-h-60 overflow-auto rounded-md border border-edge bg-surface p-1 shadow-md outline-none',
      // 原生滚动皮肤单源（max-h + overflow 既有，只补皮肤）
      scrollbar.native,
    ],
    // 选项行见 listbox.ts optionRowSlots 户籍（三件统一；hover 对 listbox 专有）。
    ...optionRowSlots,
    list: '',
  },
  // 输入框 h 轴定高（图标组 inset-e 绝对定位，px 恒 px-3 不动图标数学）；字号跟 size 走。
  // 输入框 h 轴定高；字号跟 size 走。overlay（content/list/positioner）+ optionRow 系另案不动；
  // indicatorGroup 浮层保留（防抖动设计不迁 trailing）。
  variants: {
    /**
     * 尺寸，控制输入框高度、字号与选项行密度。
     */
    size: {
      sm: {
        ...optionRowSizeVariants.sm,
        root: 'text-sm',
        control: 'h-8',
        input: 'px-2 text-sm',
        leading: 'text-sm',
        trailing: 'text-sm',
      },
      md: {
        ...optionRowSizeVariants.md,
        root: 'text-sm',
        control: 'h-9',
        input: 'px-2.5 text-sm',
        leading: 'text-sm',
        trailing: 'text-sm',
      },
      lg: {
        ...optionRowSizeVariants.lg,
        root: 'text-base',
        control: 'h-10',
        input: 'px-3 text-base',
        leading: 'text-base',
        trailing: 'text-base',
      },
    },
    /**
     * 圆角，控制触发框边角，不改变面板。
     */
    rounded: { ...field.baseVariants.rounded },
    /**
     * 外观变体，控制触发框的边框与底色。
     */
    variant: { ...field.baseVariants.variant },
  },
})
