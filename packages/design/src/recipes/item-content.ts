import { fromEntries } from '@yaniverse/toolkit/object'

import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type ItemContentVariantProps = VariantProps<typeof itemContentRecipe>
export type ItemContentParts = RecipeParts<typeof itemContentRecipe>

// `only` 轴取值域：紧凑态保留哪一条边道；content 不在其中。
export const itemContentLanes = ['before', 'leading', 'trailing', 'after'] as const
export type ItemContentLane = (typeof itemContentLanes)[number]

// 非保留道的塌缩类：只塌视觉，不动语义。
const laneCollapse = {
  before: 'w-0 overflow-hidden opacity-0 pointer-events-none',
  leading: 'w-0 overflow-hidden pointer-events-none',
  content: 'w-0 flex-none overflow-hidden opacity-0 pointer-events-none',
  trailing: 'w-0 overflow-hidden pointer-events-none',
  after: 'w-0 overflow-hidden pointer-events-none',
} as const

const allLanes = ['before', 'leading', 'content', 'trailing', 'after'] as const

// 紧凑态矩阵：每个值只留一条边道，其余四条归零。
const onlyVariants = fromEntries([
  ['none', {}],
  ...itemContentLanes.map(
    (keep) =>
      [
        keep,
        {
          root: 'gap-0 ps-0 pe-0',
          ...fromEntries(allLanes.filter((lane) => lane !== keep).map((lane) => [lane, laneCollapse[lane]] as const)),
        },
      ] as const,
  ),
] as const)

export const itemContentRecipe = tv({
  defaultVariants: { size: 'inherit', only: 'none' },
  slots: {
    root: [
      'flex w-full min-w-0 items-center justify-start gap-(--item-gap,0.5rem)',
      // 道宽变量（默认 1.25em＝图标约定尺寸）：宿主覆写一处即换道宽
      // （tree 行覆写 var(--tree-icon-size)，值巧合经变量解耦）。
      '[--item-lane:1.25em]',
      // 缺道补偿（与宿主组的 --item-gutter-* flag 配对：组内有道即 1，缺省 0；
      // 组 = menu content / tree 整树等，flag 挂宿主容器槽）。
      // before/after 恒占位：位置只由宿主装配定，leading/trailing 永不前移/后移边道。
      // 左端缺 leading 的补偿打在 content.ms（before 之后、文本之前）而非根 ps——
      // 否则有 before 无 leading 行的前置指示会被自己的 ps 顶离行首。
      // calc 在行级求值，em 基准与边道同行继承（宿主 size 轴改行字号仍恒等）；
      // --item-gap 与 gap 同源，--item-lane 与边道宽同源，宿主覆写一处即可。
      // 行内变量用 --ic-*（非下划线）：Tailwind 以 _ 表空格，--_x 在 calc 内会被误转。
      // has flag（0/1）与组 flag 做纯 calc 组合，不依赖层叠顺序
      // （双条件同 var 的先后不可控，见 Tailwind 内部排序）。
      '[--ic-has-before:0]',
      'has-data-item-content-before:[--ic-has-before:1]',
      '[--ic-has-leading:0]',
      'has-data-item-content-leading:[--ic-has-leading:1]',
      '[--ic-after:var(--item-gutter-after,0)]',
      'has-data-item-content-after:[--ic-after:0]',
      'ps-[calc((var(--item-gutter-before,0)*(1-var(--ic-has-before))+var(--item-gutter-leading,0)*(1-var(--ic-has-before))*(1-var(--ic-has-leading)))*(var(--item-lane)+var(--item-gap,0.5rem)))]',
      'pe-[calc(var(--ic-after)*(var(--item-lane)+var(--item-gap,0.5rem)))]',
      // 塌缩态（`only` 轴）归零 gap 与两侧边道补偿：组 flag 按 DOM 有无判、不感知 w-0，
      // 残留补偿会把图标顶离中心。transition 同元素起跑（类切换即过渡，DOM 常驻）。
      'motion-safe:transition-all',
    ],
    // 边道（宿主拥有、定宽 --item-lane）：before 放前置指示，after 放尾部指示。
    // 塌缩由 `only` 轴统一下发，槽内不再自带状态类。
    before: 'flex w-(--item-lane) shrink-0 items-center justify-center motion-safe:transition-all',
    leading: 'flex shrink-0 items-center',
    content: [
      'flex min-w-0 flex-1 flex-col motion-safe:transition-all',
      // 缺 leading 就地补：仅"有 before 无 leading"行取组值（before 之后、文本之前），
      // 其余三态（双全/双缺/无 before 有 leading）皆零——ps 已覆盖或无需。
      'ms-[calc(var(--item-gutter-leading,0)*var(--ic-has-before)*(1-var(--ic-has-leading))*(var(--item-lane)+var(--item-gap,0.5rem)))]',
    ],
    title: ['flex items-center gap-0.5 truncate', 'text-[1em]'],
    description: ['flex items-center gap-0.5 truncate', 'text-current/70', 'text-[0.875em]'],
    trailing: 'flex shrink-0 items-center',
    after: 'flex w-(--item-lane) shrink-0 items-center justify-center',
  },
  variants: {
    /** 字号层级，控制标题与描述的相对字号。 */
    size: {
      sm: { root: 'text-sm' },
      md: { root: 'text-base' },
      lg: { root: 'text-lg' },
      inherit: {},
    },
    /** 紧凑态，控制只保留哪一条边道。 */
    only: onlyVariants,
  },
})
