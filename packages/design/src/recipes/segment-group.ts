import { focusRing, intent } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type SegmentGroupVariantProps = VariantProps<typeof segmentGroupRecipe>
export type SegmentGroupParts = RecipeParts<typeof segmentGroupRecipe>

/**
 * segment-group recipe：与 radio-group 独立——zag 层同构（anatomy 自 radio-group 改名），
 * 视觉无交集。
 *
 * 三槽职责：`root` 群组容器（无底色）→ `label` + `list`（凹槽，底色 + `relative` 锚点）
 * → `indicator` + `item`（+ `itemText`）。底色必须落 `list`：`label` 是它的兄弟。
 *
 * `indicator` 必须渲染在 `list` 内：zag 用 `offsetLeft/offsetTop`（相对 offsetParent）
 * 定位，`list` 的 `relative` 即锚点；放错层不报错、只错位。
 *
 * `indicatorFit`：`inset`=凹槽留 gutter（滑块比外框小一圈）；`flush`=凹槽 `p-0`
 * （滑块即凹槽）。缩进量只由凹槽 gutter 一处决定，不做尺寸 calc。过渡归 zag inline，
 * recipe 不写 transition 类（inline 压过类，写了即死类）。
 */
export const segmentGroupRecipe = tv({
  defaultVariants: { intent: 'neutral', size: 'md', rounded: 'md', indicatorFit: 'inset' },
  slots: {
    root: 'flex w-fit items-center data-[orientation=horizontal]:flex-row data-[orientation=vertical]:flex-col',
    label: 'flex items-center px-3 whitespace-nowrap',
    // 凹槽：底色 + gutter + offsetParent 锚点；段间距由 gap 控制
    list: [
      // isolate：装饰层走 -z-1 垫底，需就地形成层叠上下文，否则负层会穿到祖先背景之下
      'relative isolate flex items-center bg-ui p-1',
      'data-[orientation=horizontal]:flex-row data-[orientation=vertical]:flex-col',
      'data-[orientation=horizontal]:gap-x-2 data-[orientation=vertical]:gap-y-2',
    ],
    indicator: 'pointer-events-none -z-1 h-(--height) w-(--width) shadow',
    item: [
      'group/item relative flex h-full w-full cursor-pointer items-center gap-2',
      'px-3 text-center text-ink-dim hover:text-ink',
      focusRing.data.default,
    ],
    itemText: 'truncate transition-colors select-none data-invalid:text-danger',
    // v5 视觉 part 空壳（生成器要求全覆盖）；公共面 omit，segment 形态不消费
    itemControl: '',
  },
  variants: {
    /** 语义意图，控制滑块与选中文字的颜色。 */
    intent: {
      neutral: {
        indicator: [intent.solid.neutral, 'bg-canvas dark:bg-edge'],
        item: ['data-[state=checked]:text-ink'],
      },
      primary: { indicator: [intent.solid.primary], item: ['data-[state=checked]:text-on-primary'] },
      info: { indicator: [intent.solid.info], item: ['data-[state=checked]:text-on-info'] },
      success: { indicator: [intent.solid.success], item: ['data-[state=checked]:text-on-success'] },
      warning: { indicator: [intent.solid.warning], item: ['data-[state=checked]:text-on-warning'] },
      danger: { indicator: [intent.solid.danger], item: ['data-[state=checked]:text-on-danger'] },
    },
    /** 尺寸，控制凹槽高度与字号。 */
    size: {
      // 固定高度仅 horizontal 生效（vertical 由内容撑开）
      sm: { list: 'data-[orientation=horizontal]:h-8', item: 'text-sm' },
      md: { list: 'data-[orientation=horizontal]:h-9', item: 'text-base' },
      lg: { list: 'data-[orientation=horizontal]:h-10', item: 'text-lg' },
    },
    /** 圆角，控制凹槽、滑块与选项的边角。 */
    rounded: {
      none: { list: 'rounded-none', indicator: 'rounded-none', item: 'rounded-none' },
      sm: { list: 'rounded', indicator: 'rounded-sm', item: 'rounded-sm' },
      md: { list: 'rounded-md', indicator: 'rounded-md', item: 'rounded-md' },
      lg: { list: 'rounded-lg', indicator: 'rounded-lg', item: 'rounded-lg' },
      full: { list: 'rounded-full', indicator: 'rounded-full', item: 'rounded-full' },
    },
    /** 滑块与凹槽的贴合方式。 */
    indicatorFit: {
      inset: {},
      // 凹槽去掉 gutter：滑块与 item rect 原样重合，任意 gutter 改动都不会错位
      flush: { list: 'p-0' },
    },
  },
})
