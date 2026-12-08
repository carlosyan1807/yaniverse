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
    // label 收敛 labelBase（原 mb-1 block text-ink-dim）：字色 dim→ink，间距改由
    // root 的 flex gap-1 承担（= 原 mb-1 的 4px）。
    root: 'flex w-full flex-col gap-1',
    label: labelBase,
    // 纯布局：相对定位锚（图标组浮层）+ 高度锚（Trigger h-full）。外观（边框/底/
    // 圆角/环）全归 Trigger（整框顶满的行为件，环自画 pseudo，X 持焦天然不亮框）。
    control: [
      'relative flex w-full items-center',
      '[--has-clear-trigger:0] [--has-indicator:0] [--trigger-gap:--spacing(7)]',
      'has-data-[part=indicator]:[--has-indicator:1] has-[[data-part=clear-trigger]:not([hidden])]:[--has-clear-trigger:1]',
    ],
    trigger: [
      'flex h-full w-full min-w-24 items-center gap-0.5',
      'cursor-pointer rounded-md px-2',
      'pe-[calc(var(--trigger-gap)*var(--has-clear-trigger,0)+var(--trigger-gap)*var(--has-indicator,0))]',
      'text-ink data-placeholder-shown:text-ink-dim',
      field.faceState,
      'data-invalid:outline-danger',
      'data-invalid:outline-1',
      'data-invalid:focus-visible:outline-2',
    ],
    // 图标组浮层（chakra 同构）：absolute 脱离文档流（Trigger 参照物恒整框宽），
    // 整体穿透，唯 X 恢复事件。Trigger 的 pe 由 `--has-*` 变量按图标实际存在与否
    // 计算（`:not([hidden])` 守卫：zag 隐藏 X 时元素仍在 DOM，不判 hidden 会恒留位）。
    indicatorGroup: 'pointer-events-none absolute inset-e-0 top-0 bottom-0 flex items-center gap-0.5 pe-2',
    indicator: 'shrink-0 grow-0 text-neutral',
    clearTrigger: [
      // focusRing.pseudo.tight,
      field.trigger,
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
      none: { trigger: 'rounded-none' },
      xs: { trigger: 'rounded-xs' },
      sm: { trigger: 'rounded-sm' },
      md: { trigger: 'rounded-md' },
      lg: { trigger: 'rounded-lg' },
      xl: { trigger: 'rounded-xl' },
      full: { trigger: 'rounded-full' },
    },
    // 外观核走 input 盒子（缺省 outline，底 surface→canvas 一次性差，见 listbox.ts 注）。
    /** 样式变体，控制触发框的背景、边框与文字呈现。 */
    variant: {
      outline: { trigger: field.box.outline },
      subtle: { trigger: field.box.subtle },
    },
  },
})
