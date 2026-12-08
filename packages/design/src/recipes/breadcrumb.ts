import { focusRing, intent } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type BreadcrumbVariantProps = VariantProps<typeof breadcrumbRecipe>
export type BreadcrumbParts = RecipeParts<typeof breadcrumbRecipe>

/**
 * 中性 chrome（落位无关）：surface 复合（subtle 底 + outline 边框，Radix Themes
 * 同名先例）/ subtle 浅底 / outline 描边（canvas 最淡底）/ ghost 全透明。
 * 直接引 presets 中性档（含 text-ink-dim：dim 系 11 阶，比 solid 9 阶更亮，
 * 与浅底对比更足）；interaction 在 compound 按落位叠加——separate 落每项
 * （底色悬停），united 只落静态 chrome（整条不变色，悬停仅文字）。
 * surface 为嵌套数组（[outline, subtle]），tv 拍平时 subtle 的 bg 胜、
 * outline 的边框色保留。有边框档（surface/outline）自供 `border` 宽
 * （preset 只有色无宽，base 不供宽度）。
 */
const chrome = {
  // 有边框档自供宽度（preset 只有色无宽）
  surface: ['border', intent.surface.neutral],
  outline: ['border', intent.outline.neutral],
  subtle: [intent.subtle.neutral],
  ghost: [intent.ghost.neutral],
} as const

/**
 * united 药丸成员（recipe 内常量，组件侧零 CSS）：`bg-transparent text-inherit`
 * 拍平为壳的字色与透明底（list 壳统一供边框与底色，成员无独立 chrome，
 * kbd member 同款语义；此处保留 base 的 px-2：面包屑项为可变文本，
 * 壳不供横向内边距）。`shadow-none` 防 preset 底色的 inset 美术渗入。
 */
const member = 'bg-transparent text-inherit shadow-none'

export const breadcrumbRecipe = tv({
  defaultVariants: { appearance: 'separate', variant: 'ghost', size: 'md', rounded: 'md' },
  slots: {
    root: '',
    list: 'flex w-fit list-none flex-nowrap items-center overflow-hidden',
    item: [
      'relative inline-flex items-center whitespace-nowrap',
      'px-2 transition-colors data-current:pointer-events-none',
      'hover:text-ink',
      'data-current:text-ink',
    ],
    separator: 'px-1 text-ink-dim',
    // 固定正方小钮（图标 1.25em + min-w-6 保 24px 点击区）：
    // `size-full` 会让 focus outline 被 list 的 overflow-hidden 裁掉上下边，
    // 故不定高吃满，改自身正方形。
    ellipsis: [
      'flex items-center justify-center rounded-[inherit]',
      'aspect-square min-w-6',
      'bg-transparent text-inherit hover:text-ink',
      focusRing.pseudo.tight,
    ],
  },
  variants: {
    /** 样式变体，控制背景与边框的组合。 */
    variant: {
      surface: {},
      subtle: {},
      outline: {},
      ghost: {},
    },
    /** 尺寸，控制项高与字号。 */
    size: {
      sm: { item: 'h-7 text-xs' },
      md: { item: 'h-8 text-sm' },
      lg: { item: 'h-9 text-base' },
    },
    /** 圆角，控制项或整条容器的轮廓圆润程度。 */
    rounded: {
      none: {},
      sm: {},
      md: {},
      lg: {},
      xl: {},
      full: {},
    },
    /** 背景与边框的落位，控制应用在每一项还是整条列表容器上。 */
    appearance: {
      separate: {},
      united: {},
    },
  },
  compoundVariants: [
    // separate：chrome 落每项（ellipsis 经外层 li 自动复用，无需单列）
    {
      appearance: 'separate',
      variant: 'surface',
      class: { item: [chrome.surface, intent.surfaceInteraction.neutral] },
    },
    { appearance: 'separate', variant: 'subtle', class: { item: [chrome.subtle, intent.subtleInteraction.neutral] } },
    {
      appearance: 'separate',
      variant: 'outline',
      class: { item: [chrome.outline, intent.outlineInteraction.neutral] },
    },
    { appearance: 'separate', variant: 'ghost', class: { item: [chrome.ghost, intent.ghostInteraction.neutral] } },
    // united：chrome 落整条 list，项拍平为成员态
    { appearance: 'united', variant: 'surface', class: { list: chrome.surface, item: member } },
    { appearance: 'united', variant: 'subtle', class: { list: chrome.subtle, item: member } },
    { appearance: 'united', variant: 'outline', class: { list: chrome.outline, item: member } },
    { appearance: 'united', variant: 'ghost', class: { list: chrome.ghost, item: member } },
    // separate 圆角：每项全圆（独立药丸）
    { appearance: 'separate', rounded: 'none', class: { item: 'rounded-none' } },
    { appearance: 'separate', rounded: 'sm', class: { item: 'rounded-sm' } },
    { appearance: 'separate', rounded: 'md', class: { item: 'rounded-md' } },
    { appearance: 'separate', rounded: 'lg', class: { item: 'rounded-lg' } },
    { appearance: 'separate', rounded: 'xl', class: { item: 'rounded-xl' } },
    { appearance: 'separate', rounded: 'full', class: { item: 'rounded-full' } },
    // united 圆角：圆角落 list，项首尾内圆（bar 两端）
    { appearance: 'united', rounded: 'none', class: { list: 'rounded-none', item: 'rounded-none' } },
    {
      appearance: 'united',
      rounded: 'sm',
      class: { list: 'rounded-sm', item: 'first:rounded-s-sm last:rounded-e-sm' },
    },
    {
      appearance: 'united',
      rounded: 'md',
      class: { list: 'rounded-md', item: 'first:rounded-s-md last:rounded-e-md' },
    },
    {
      appearance: 'united',
      rounded: 'lg',
      class: { list: 'rounded-lg', item: 'first:rounded-s-lg last:rounded-e-lg' },
    },
    {
      appearance: 'united',
      rounded: 'xl',
      class: { list: 'rounded-xl', item: 'first:rounded-s-xl last:rounded-e-xl' },
    },
    {
      appearance: 'united',
      rounded: 'full',
      class: { list: 'rounded-full', item: 'first:rounded-s-full last:rounded-e-full' },
    },
  ],
})
