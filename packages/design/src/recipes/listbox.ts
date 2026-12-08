import { field, labelBase, scrollbar } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type ListboxVariantProps = VariantProps<typeof listboxRecipe>
export type ListboxParts = RecipeParts<typeof listboxRecipe>

/** 选项行共享槽名骨架（select/listbox/combobox；menu 外观独立） */
type OptionRowSlotName = 'empty' | 'item' | 'itemText' | 'itemIndicator' | 'itemGroup' | 'itemGroupLabel'
/** 槽值形态：tv ClassValue 的子集（字面串 + 可嵌套数组） */
type OptionRowSlotValue = string | OptionRowSlotValue[] | ReadonlyArray<OptionRowSlotValue>

/**
 * 选项行共享槽户籍（三件展开复用；menu 外观独立不参）。
 *
 * `satisfies` 而非 `Record` 注解：键名照验（拼错即错），推导保持窄类型
 * （`item` 仍是 `string[]`，listbox 展开追加 hover 对无需 cast）。
 */
export const optionRowSlots = {
  empty: 'px-3 py-2 text-ink-dim text-sm',
  item: [
    'disabled:dimmed',
    'flex items-center justify-between',
    'cursor-pointer rounded-md outline-none transition-colors',
    'text-ink-dim data-[state=checked]:text-ink data-highlighted:text-ink',
    'data-highlighted:bg-ui-hover',
  ],
  itemText: 'grow',
  itemIndicator: 'shrink-0 text-ink',
  itemGroup: 'flex flex-col',
  itemGroupLabel: ['flex min-w-0 items-center gap-2 truncate font-bold text-ink-dim'],
} as const satisfies Record<OptionRowSlotName, OptionRowSlotValue>

/**
 * 选项行 size 共享片段（select/listbox/combobox 三件展开；各 recipe 再补自家
 * 控件/输入槽）。item 与控件以 md 为现状基线零差（字号 text-base = 原继承值）；
 * 唯 itemGroupLabel 收敛为 p-1/1.5/2 阶梯（原 p-2，md 现为 p-1.5，属有意收敛）。
 * 基底 padding 已抽空，完全由本片段供给（见 optionRowSlots 注）。
 */
export const optionRowSizeVariants = {
  sm: { label: 'text-xs', item: 'px-2.5 py-1 text-sm', itemGroupLabel: 'p-1 text-xs' },
  md: { label: 'text-sm', item: 'px-3 py-1.5 text-base', itemGroupLabel: 'p-1.5 text-sm' },
  lg: { label: 'text-base', item: 'px-3.5 py-2 text-lg', itemGroupLabel: 'p-2 text-base' },
} as const

export const listboxRecipe = tv({
  defaultVariants: { variant: 'outline', size: 'md', rounded: 'md' },
  slots: {
    root: 'flex flex-col gap-1',
    label: labelBase,
    input: [field.text, field.faceState, 'flex-auto transition-colors'],
    content: [
      'max-h-60 overflow-auto rounded-md border border-edge bg-surface p-1 outline-none',
      // 原生滚动皮肤单源（max-h + overflow 既有，只补皮肤）
      scrollbar.native,
    ],
    ...optionRowSlots,
    // hover 对只此一家：listbox 机器 hover 需 opt-in，他处机器自响亮（此对即时
    // 兜底；显式关 hover 时 CSS 照绘，ark 同款取舍）。基底见 optionRowSlots。
    item: [...optionRowSlots.item, 'hover:text-ink', 'hover:bg-ui-hover'],
    valueText: 'text-ink',
  },
  variants: {
    /**
     * 尺寸，控制输入框高度、字号与选项行密度。
     */
    size: {
      sm: { ...optionRowSizeVariants.sm, input: 'h-8 px-2.5 text-sm' },
      md: { ...optionRowSizeVariants.md, input: 'h-9 px-3 text-base' },
      lg: { ...optionRowSizeVariants.lg, input: 'h-10 px-3.5 text-lg' },
    },
    // rounded 只控触发框（input）；content/item 固定 md——面板是 surface 决策，
    // 不跟触发框形状（full 的 pill 面板即灾难）；underline 变体落触发框时在此补中和 compound。
    /**
     * 圆角，只控制触发框；面板与选项不随其变化。
     */
    rounded: {
      none: { input: 'rounded-none' },
      xs: { input: 'rounded-xs' },
      sm: { input: 'rounded-sm' },
      md: { input: 'rounded-md' },
      lg: { input: 'rounded-lg' },
      xl: { input: 'rounded-xl' },
      full: { input: 'rounded-full' },
    },
    // 外观核走 input 盒子（缺省 outline：边框 edge + 底 canvas——原底 surface，
    // 切 canvas 属一次性视觉差，canvas 页零差；subtle 无边框填充 ui）。
    /**
     * 外观变体，控制触发框的边框与底色。
     */
    variant: {
      outline: { input: field.box.outline },
      subtle: { input: field.box.subtle },
    },
  },
})
