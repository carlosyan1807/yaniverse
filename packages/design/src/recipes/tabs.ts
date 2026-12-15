import { focusRing } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type TabsVariantProps = VariantProps<typeof tabsRecipe>
export type TabsParts = RecipeParts<typeof tabsRecipe>

export const tabsRecipe = tv({
  defaultVariants: { variant: 'segment', size: 'md', rounded: 'md', fit: 'content', indicatorFit: 'inset' },
  slots: {
    root: 'flex w-full gap-2 data-[orientation=horizontal]:flex-col data-[orientation=vertical]:flex-row',
    // isolate：装饰层走 -z-1 垫底，需就地形成层叠上下文，否则负层会穿到祖先背景之下
    list: 'relative isolate flex w-full shrink-0 items-center transition-[padding,width,height] data-[orientation=vertical]:flex-col',
    indicator: 'pointer-events-none -z-1',
    trigger: [
      'relative inline-flex items-center justify-center gap-0.5',
      'cursor-pointer px-3 whitespace-nowrap',
      'transition-[color,width,height,flex-basis,padding] data-selected:text-ink',
      'data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full data-[orientation=vertical]:py-1.5',
      focusRing.pseudo.default,
      'disabled:dimmed',
    ],
    content: [
      'w-full grow overflow-hidden p-3',
      // '[--slide-distance:2em]',
      // 'data-[orientation=horizontal]:data-[state=open]:slide-in-from-right',
      // 'data-[orientation=horizontal]:data-[state=open]:fade-in',
      // 'data-[orientation=horizontal]:data-[state=open]:animate-in',
      // 'data-[orientation=horizontal]:data-[state=closed]:slide-out-to-left',
      // 'data-[orientation=horizontal]:data-[state=closed]:fade-out',
      // 'data-[orientation=horizontal]:data-[state=closed]:animate-out',
    ],
  },
  variants: {
    /** 形态，控制滑块或线条指示器。 */
    variant: {
      segment: {
        list: 'bg-ui p-1',
        indicator: 'h-(--height) w-(--width) rounded bg-canvas shadow dark:bg-edge',
        trigger: 'text-ink-dim not-disabled:hover:text-ink',
      },
      line: {
        list: [
          'data-[orientation=horizontal]:shadow-[inset_0_-2px_0_0_var(--color-seam)]',
          'data-[orientation=vertical]:shadow-[inset_2px_0_0_0_var(--color-seam)]',
        ],
        indicator:
          'bg-primary data-[orientation=horizontal]:bottom-0 data-[orientation=horizontal]:h-0.5 data-[orientation=horizontal]:w-(--width) data-[orientation=vertical]:left-0 data-[orientation=vertical]:h-(--height) data-[orientation=vertical]:w-0.5',
        trigger: 'text-ink-dim not-disabled:hover:text-ink data-selected:text-ink',
      },
    },
    /** 触发器宽度分配，控制均分还是贴合内容。 */
    fit: {
      // 均摊是布局行为轴，与形态皮肤正交：fill = trigger 均摊槽宽（segment 滑块
      // 主流语言，默认）；content = trigger 贴内容宽（line 下划线语言，消费侧显式传）
      fill: { list: 'data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full', trigger: 'basis-full' },
      content: { list: 'data-[orientation=horizontal]:w-fit data-[orientation=vertical]:h-fit' },
    },
    /** 指示器贴合方式，控制其与外框的相对尺寸。 */
    indicatorFit: {
      // 指示器与凹槽的相对尺寸（跨件同名轴，与 segment-group 同责）。缩进量由
      // `p-1` 一处决定，不做尺寸 calc。
      inset: {},
      flush: { list: 'p-0' },
    },
    /** 尺寸，控制高度与字号。 */
    size: {
      sm: { list: 'data-[orientation=horizontal]:h-8 data-[orientation=vertical]:w-32', trigger: 'text-sm' },
      md: { list: 'data-[orientation=horizontal]:h-9 data-[orientation=vertical]:w-40', trigger: 'text-base' },
      lg: { list: 'data-[orientation=horizontal]:h-10 data-[orientation=vertical]:w-48', trigger: 'text-lg' },
    },
    /** 圆角，控制列表、触发器与指示器的边角。 */
    rounded: {
      none: { list: 'rounded-none', trigger: 'rounded-none', indicator: 'rounded-none' },
      sm: { list: 'rounded', trigger: 'rounded-sm', indicator: 'rounded-sm' },
      md: { list: 'rounded-md', trigger: 'rounded', indicator: 'rounded-md' },
      lg: { list: 'rounded-lg', trigger: 'rounded', indicator: 'rounded-lg' },
      full: { list: 'rounded-full', trigger: 'rounded-full', indicator: 'rounded-full' },
    },
  },
  compoundVariants: [{ variant: 'line', class: { list: 'rounded-none' } }],
})
