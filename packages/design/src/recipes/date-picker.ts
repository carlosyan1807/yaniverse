import { focusRing, motion, overlay } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type DatePickerVariantProps = VariantProps<typeof datePickerRecipe>
export type DatePickerParts = RecipeParts<typeof datePickerRecipe>

export const datePickerRecipe = tv({
  defaultVariants: {},
  slots: {
    root: 'flex flex-col gap-1',
    label: 'text-sm font-medium text-ink',
    control: 'flex items-center gap-2',
    input: 'rounded-md border border-edge bg-surface px-3 py-1.5 text-ink outline-none',
    // 日历是密集网格：触发器与日期格一律紧凑环（offset-1）；输入框/原生 select 走 border 系
    trigger: ['rounded-md border border-edge p-1.5 text-ink-dim hover:text-ink', focusRing.pseudo.tight],
    clearTrigger: ['text-ink-dim hover:text-ink', focusRing.pseudo.tight],
    // positioner 的 z-index 由 zag 以 inline 注入（`z-index: var(--z-index)`），recipe 不写
    positioner: '',
    content: [
      overlay.zContent,
      'rounded-md border border-edge bg-surface p-3 shadow-md outline-none',
      motion.open.fade,
      motion.closed.fade,
    ],
    view: 'flex flex-col gap-2',
    viewControl: 'flex items-center justify-between',
    viewTrigger: ['rounded-md px-2 py-1 text-ink hover:bg-surface', focusRing.pseudo.tight],
    prevTrigger: ['rounded-md p-1 text-ink-dim hover:text-ink', focusRing.pseudo.tight],
    nextTrigger: ['rounded-md p-1 text-ink-dim hover:text-ink', focusRing.pseudo.tight],
    rangeText: 'text-ink',
    table: 'w-full border-collapse',
    tableHead: '',
    tableHeader: 'p-1 text-xs font-normal text-ink-dim',
    tableBody: '',
    tableRow: '',
    tableCell: 'p-0 text-center',
    tableCellTrigger: [
      'flex h-8 w-8 items-center justify-center rounded-md text-ink hover:bg-surface data-selected:bg-primary data-selected:text-on-primary',
      focusRing.pseudo.tight,
    ],
    weekNumberCell: 'p-1 text-xs text-ink-dim',
    weekNumberHeaderCell: 'p-1 text-xs text-ink-dim',
    monthSelect: 'rounded-md border border-edge bg-surface px-2 py-1 text-ink',
    yearSelect: 'rounded-md border border-edge bg-surface px-2 py-1 text-ink',
    presetTrigger: ['rounded-md px-2 py-1 text-ink hover:bg-surface', focusRing.pseudo.tight],
    valueText: 'text-ink',
  },
  variants: {},
})
