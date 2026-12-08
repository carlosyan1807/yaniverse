import { focusRing, intent } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type RadioGroupVariantProps = VariantProps<typeof radioGroupRecipe>
export type RadioGroupParts = RecipeParts<typeof radioGroupRecipe>

/**
 * radio-group recipe：圆点形态（传统单选）。
 *
 * 与 segment-group 各持一套，不共享 morph——滑块形态属 segment。indicator 是 ark 的
 * rect 指示器件，圆点形态无
 * 滑块，故 `hidden` 收口占位（zag 仍注入 rect 变量，只是不进视觉）；该 part 不进公共面。
 *
 * `item` 是 roving 行容器而非焦点环载体：键盘焦点环落 `itemControl`（圆点）。
 * `data-invalid` 锚点随形态基底走，zag invalid 时各部件带空属性，presence 选择器命中。
 */
export const radioGroupRecipe = tv({
  defaultVariants: { intent: 'primary', size: 'md', rounded: 'md' },
  slots: {
    root: 'flex items-center data-[orientation=horizontal]:flex-row data-[orientation=horizontal]:gap-x-2 data-[orientation=vertical]:flex-col data-[orientation=vertical]:gap-y-2',
    label: 'flex items-center whitespace-nowrap text-ink-dim',
    indicator: 'pointer-events-none hidden shadow',
    item: 'group/item relative flex h-full cursor-pointer items-center gap-2 data-[orientation=vertical]:w-full',
    itemText: 'truncate transition-colors select-none data-invalid:text-danger',
    itemControl: [
      'flex shrink-0 items-center justify-center',
      'rounded-full border-2 border-edge bg-surface',
      'transition-all group-active/item:translate-y-px',
      'data-invalid:border-danger data-[state=checked]:[&>svg[data-icon-root]]:scale-100',
      '*:data-icon-root:size-full *:data-icon-root:origin-center *:data-icon-root:scale-0 *:data-icon-root:transition-transform',
      // 选中态圆点是实心染色底，内部图标取 canvas 反色
      '*:data-icon-root:text-canvas',
      focusRing.data.tight,
    ],
  },
  variants: {
    /**
     * 语义意图，控制选中状态的色系。
     */
    intent: {
      neutral: {
        itemControl: [intent.checked.neutral, 'group-hover/item:data-[state=unchecked]:bg-ui'],
      },
      primary: {
        itemControl: [intent.checked.primary, 'group-hover/item:data-[state=unchecked]:bg-primary-ui'],
      },
      info: {
        itemControl: [intent.checked.info, 'group-hover/item:data-[state=unchecked]:bg-info-ui'],
      },
      success: {
        itemControl: [intent.checked.success, 'group-hover/item:data-[state=unchecked]:bg-success-ui'],
      },
      warning: {
        itemControl: [intent.checked.warning, 'group-hover/item:data-[state=unchecked]:bg-warning-ui'],
      },
      danger: {
        itemControl: [intent.checked.danger, 'group-hover/item:data-[state=unchecked]:bg-danger-ui'],
      },
    },
    /**
     * 尺寸，控制控件大小与文字字号。
     */
    size: {
      sm: { itemControl: 'size-4', itemText: 'text-sm' },
      md: { itemControl: 'size-5', itemText: 'text-base' },
      lg: { itemControl: 'size-6', itemText: 'text-lg' },
    },
    /**
     * 圆角，控制根、选项与指示器的圆角。
     */
    rounded: {
      none: { root: 'rounded-none', item: 'rounded-none', indicator: 'rounded-none' },
      sm: { root: 'rounded-sm', item: 'rounded-sm', indicator: 'rounded-sm' },
      md: { root: 'rounded-md', item: 'rounded-md', indicator: 'rounded-md' },
      lg: { root: 'rounded-lg', item: 'rounded-lg', indicator: 'rounded-lg' },
      full: { root: 'rounded-full', item: 'rounded-full', indicator: 'rounded-full' },
    },
  },
})
