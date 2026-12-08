import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type KbdVariantProps = VariantProps<typeof kbdRecipe>
export type KbdParts = RecipeParts<typeof kbdRecipe>

/**
 * 键帽 chrome（落位无关）：raised 键帽（边框 + 底部加厚），subtle 平底（有底无边框，
 * 底取 preset subtle 中性档的 `bg-ui`，字保留 `text-inherit` 跟随宿主——kbd 是饰件
 * 非意图载体，无 intent 轴，跟随宿主是本分），ghost 全透明（弱化文字色，menu 内
 * 低调不喧宾夺主——值面与 preset ghost 中性档一致，此处自持以免引入 intent×variant
 * compound 矩阵）。root / united-group 两处引用同一常量——chrome 新增属性
 *（如 inset 立体阴影）只改一处，两处自动生效，无反写清单。
 *
 * inset 阴影已随色板 gray/black alpha 阶就绪接入 raised：
 * inset 0 -.05em .5em var(--color-gray-a3), inset 0 .05em var(--color-gray-a11), inset 0 .25em .5em var(--color-gray-a2), inset 0 -.1em var(--color-black-a11), 0 0 0 .075em var(--color-gray-a7), 0_.08em_.17em var(--color-black-a12)
 */
const chrome = {
  raised:
    'bg-ui text-ink shadow-[inset_0_-.05em_.5em_var(--color-gray-a3),inset_0_.05em_var(--color-gray-a11),inset_0_.25em_.5em_var(--color-gray-a2),inset_0_-.1em_var(--color-black-a11),0_0_0_.075em_var(--color-gray-a7),0_.08em_.17em_var(--color-black-a12)]',
  subtle: 'bg-ui text-inherit',
  ghost: 'bg-transparent text-ink-dim',
} as const

/**
 * united 药丸成员（recipe 内常量，组件侧零 CSS）：永远扁平透明
 *（border 宽保留 1px 透明，占位与键帽一致），字色继承外壳——
 * united 落位下颜色由壳治理，成员不自带字色。
 */
const member = 'bg-transparent px-0 text-inherit shadow-none'

export const kbdRecipe = tv({
  defaultVariants: { variant: 'raised', size: 'md', appearance: 'separate' },
  slots: {
    group: ['inline-flex max-w-min shrink-0 items-center justify-center rounded-lg select-none'],
    root: [
      'inline-flex shrink-0 items-center justify-center select-none',
      'align-middle leading-none whitespace-nowrap',
      'max-w-min min-w-6 rounded-md px-1',
    ],
    // keyLabel 无 chrome 纯语义：只清 preflight 的 `abbr[title]` dotted 下划线
    //（preflight 用 :where 选择器，零优先级，工具类恒胜）。
    keyLabel: ['font-mono no-underline'],
    separator: ['font-sans text-ink-dim/70'],
  },
  variants: {
    /** 键帽外观，控制底色、边框与阴影。 */
    variant: {
      raised: { root: chrome.raised },
      subtle: { root: chrome.subtle },
      ghost: { root: chrome.ghost },
    },
    /** 键帽尺寸。 */
    size: {
      sm: { root: 'h-5 text-tiny', group: 'gap-1' },
      md: { root: 'h-6 text-xs', group: 'gap-1' },
      lg: { root: 'h-7 text-sm', group: 'gap-1.5' },
      // 宿主跟随：字号/间距/盒模型全 em 化，基准 = 宿主行字号
      inherit: {
        group: 'gap-[0.25em] text-[0.875em]',
        root: 'h-auto min-w-0 px-[0.25em] text-[1em]',
        keyLabel: 'font-sans',
        separator: 'text-[1em]',
      },
    },
    /** 组合键外观，控制按键是独立键帽还是整体药丸。 */
    appearance: {
      separate: { group: 'bg-transparent' },
      united: {},
    },
  },
  compoundVariants: [
    // united：组壳药丸 chrome + root 同槽拍平为成员态（三档）
    { appearance: 'united', variant: 'raised', class: { group: chrome.raised, root: member } },
    { appearance: 'united', variant: 'subtle', class: { group: chrome.subtle, root: member } },
    { appearance: 'united', variant: 'ghost', class: { group: chrome.ghost, root: member } },
    // united 壳高度档（成员 h-5/6/7，壳 h-6/7/8 + 横向内边距）
    { appearance: 'united', size: 'sm', class: { group: 'h-6 px-1' } },
    { appearance: 'united', size: 'md', class: { group: 'h-7 px-1.5' } },
    { appearance: 'united', size: 'lg', class: { group: 'h-8 px-2' } },
    // ghost+inherit：menu 行尾饰件——去盒（padding 归零，h/min-w 由 inherit 基线已收），
    // 字色转 currentColor + 壳 opacity-60 弱化（shadcn shortcut 同款常驻弱化），
    // highlight/danger 行自动跟随宿主行文色
    {
      variant: 'ghost',
      size: 'inherit',
      class: { group: 'opacity-60', root: 'px-0 text-current', separator: 'text-current' },
    },
  ],
})
