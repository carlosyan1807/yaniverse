import { field, labelBase, motion, overlay, scrollbar } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import { optionRowSizeVariants, optionRowSlots } from './listbox.ts'
import type { RecipeParts } from './types.ts'

export type SelectVariantProps = VariantProps<typeof selectRecipe>
export type SelectParts = RecipeParts<typeof selectRecipe>

export const selectRecipe = tv({
  defaultVariants: { variant: 'outline', size: 'md', rounded: 'md' },
  slots: {
    root: 'flex w-full flex-col gap-1',
    label: labelBase,
    control: [
      '[--has-clear-trigger:0] [--has-indicator:0] [--trigger-gap:--spacing(7)]',
      'has-data-[part=indicator]:[--has-indicator:1] has-[[data-part=clear-trigger]:not([hidden])]:[--has-clear-trigger:1]',
      'relative flex w-full items-center justify-end',
      'disabled:dimmed',
      'outline-2 -outline-offset-1 outline-transparent',
      'not-data-[state=open]:data-invalid:outline-danger',
      'not-data-[state=open]:data-invalid:outline-1',
      'has-[[data-part=trigger]:focus-visible]:outline-edge-hover',
      'data-invalid:has-[[data-part=trigger]:focus-visible]:outline-danger-hover',
      'data-invalid:has-[[data-part=trigger]:focus-visible]:outline-2',
    ],
    trigger: [
      'absolute inset-0 flex items-center gap-0.5',
      'min-w-24 px-2',
      'outline-none',
      'cursor-pointer disabled:cursor-not-allowed',
      'pe-[calc(var(--trigger-gap)*var(--has-clear-trigger,0)+var(--trigger-gap)*var(--has-indicator,0))]',
    ],
    indicatorGroup: 'pointer-events-none absolute inset-e-0 top-0 bottom-0 flex items-center',
    indicator: 'shrink-0 grow-0 pe-2 text-neutral not-data-[state=open]:data-invalid:text-danger',
    clearTrigger: [
      field.trigger,
      'z-1',
      'pointer-events-auto shrink-0 grow-0 rounded-full text-neutral hover:text-ink',
    ],
    // positioner 的 z-index 由 zag 以 inline 注入（`z-index: var(--z-index)`），recipe 不写
    positioner: '',
    content: [
      overlay.zContent,
      overlay.transformOrigin,
      motion.open.fade,
      motion.open.zoom,
      'flex flex-col overflow-y-auto',
      'min-w-(--reference-width)',
      'max-h-[min(var(--available-height,300px),300px)]',
      'rounded-md border border-seam outline-none',
      'bg-surface p-1 shadow-md',
      // 原生滚动皮肤单源（本 content 已有 max-h + overflow-y-auto，只补皮肤）
      scrollbar.native,
    ],
    list: '',
    // 选项行见 listbox.ts optionRowSlots 户籍（三件统一；hover 对 listbox 专有）。
    ...optionRowSlots,
    valueText: 'min-w-0 truncate text-start',
  },
  variants: {
    // 控件高照 input 节奏（h-8/9/10）；选项行密度 + label 字号走共享片段。
    /** 尺寸，控制控件高度、字号与选项行密度。 */
    size: {
      sm: { ...optionRowSizeVariants.sm, control: 'h-8', trigger: 'text-sm', indicatorGroup: 'text-sm' },
      md: { ...optionRowSizeVariants.md, control: 'h-9', trigger: 'text-base', indicatorGroup: 'text-base' },
      lg: { ...optionRowSizeVariants.lg, control: 'h-10', trigger: 'text-lg', indicatorGroup: 'text-lg' },
    },
    // rounded 只控触发框（trigger）；content/item 固定 md（见 listbox.ts 注）。
    /** 圆角，控制触发框边角的圆润程度。 */
    rounded: {
      none: { control: 'rounded-none' },
      xs: { control: 'rounded-xs' },
      sm: { control: 'rounded-sm' },
      md: { control: 'rounded-md' },
      lg: { control: 'rounded-lg' },
      xl: { control: 'rounded-xl' },
      full: { control: 'rounded-full' },
    },
    // 外观核走 input 盒子（缺省 outline，底 surface→canvas 一次性差，见 listbox.ts 注）。
    /** 样式变体，控制触发框的背景、边框与文字呈现。 */
    variant: {
      outline: {
        control: [field.box.outline, 'data-[state=open]:border-edge-hover'],
        trigger: 'text-ink data-placeholder-shown:text-edge',
      },
      subtle: {
        control: [field.box.subtle, 'data-[state=open]:bg-ui-hover'],
        trigger: 'text-ink data-placeholder-shown:text-edge-hover',
      },
    },
  },
})
