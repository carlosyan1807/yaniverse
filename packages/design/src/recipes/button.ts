import { focusRing, intent } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'

export type ButtonVariantProps = VariantProps<typeof buttonRecipe>

/**
 * raised finish（可按压）：sheen + bevel 高光 + 中性描边 + 外投 + 按下下沉。意图无关，
 * 颜色由 compound 的 solid 系提供；hover 复用 solidInteraction（与 flat
 * 同语言），press 分化（inset + 下沉 + 变暗，无 scale/ripple）。
 * 中性描边（`0 0 0 1px 黑/0.12`，意图无关，亮底钉轮廓——仿 kbd `gray-a7` 环；
 * 白顶光在 warning 黄上先天没对比，轮廓 + 海拔才是亮色的立体来源）。
 *
 * `border-0`：防 compound 的 solid 色系带入边框宽（`border-*` 色类激活
 * preflight `border: 0 solid` 的宽度位）——inset 美术被往内顶 2px，高光悬空
 * 读成一圈内描边。radix 把 border 放 `::after` 上是同一道理（主盒无边框，
 * 美术贴边）；border-0 是不加伪元素层的廉价等价。
 *
 * 按下行程借 radix 形、取半档：`pt-0.5` 只沉内容不挪框（柱塞语义；固定高故盒高不变；
 * radix 按尺寸 1px/2px，半档 0.5px 阈值下不触发字形吸附，主反馈由阴影/变暗承担）。
 * 变暗抄 radix 数
 * （light `brightness(0.92)` / dark `brightness(1.08)`）。
 * 纵向 sheen（白顶光 + 黑底影）走 bg-image，与底色零冲突。
 *
 * `motion-safe:active:translate-y-0` 中和 base 全局位移：修饰符栈相同，
 * compound 后胜（与 iconButton `p-0` 覆盖 size `px-*` 同机制）。
 */
const raisedChrome = [
  'border-0',
  'shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_0_0_1px_rgb(0_0_0/0.08),0_1px_2px_rgb(0_0_0/0.15),0_2px_8px_rgb(0_0_0/0.08)]',
  'bg-[linear-gradient(to_bottom,rgb(255_255_255/0.18),transparent_55%),linear-gradient(to_top,rgb(0_0_0/0.08),transparent_45%)]',
  'active:shadow-[inset_0_2px_4px_rgb(0_0_0/0.15),0_0_0_1px_rgb(0_0_0/0.12)] active:brightness-92 dark:active:brightness-108',
  'motion-safe:active:translate-y-0 motion-safe:active:pt-0.5',
  'disabled:shadow-none',
]

/**
 * 按钮基 recipe（内部件，不经公共面导出）：intent / variant / size / rounded
 * 四轴 + 全量 intent×variant 色彩 compound。`buttonRecipe`（+ fullWidth）与
 * `iconButtonRecipe`（+ 方形 icon-only 外观）皆由此 extend——有 fullWidth 诉求的
 * 只有 Button 本体，故 fullWidth 落子 recipe 不落基座（IconButton 在类型与运行
 * 时双层见不到它，无需赎金中和）。
 */
const buttonBaseRecipe = tv({
  base: [
    'relative inline-flex items-center justify-center',
    'overflow-clip font-medium select-none',
    'transform-gpu transition-all motion-safe:active:translate-y-px motion-reduce:transition-none',
    focusRing.pseudo.default,
    'disabled:dimmed',
  ],
  variants: {
    /** 语义意图，控制颜色方案与强调程度。 */
    intent: {
      neutral: '',
      primary: '',
      success: '',
      warning: '',
      danger: '',
      info: '',
    },
    /** 样式变体，控制背景、边框与文字呈现。 */
    variant: {
      solid: '',
      subtle: '',
      // 有边框档自供宽度（preset 只有 `border-seam` 色无宽；此处 `border-2` 与色类分属不同组，twMerge 共存）
      surface: 'border-2 *:data-press-effect-root:-inset-0.5',
      outline: 'border-2 *:data-press-effect-root:-inset-0.5',
      ghost: '',
      // 纯文字档：全程透明只变字色（老 ghost 手感，高密度/嵌入式静音位）
      text: '',
      // 无 link：链接真相单一来源归 linkRecipe；
      // <button> 形态的链接 = <LinkRoot asChild><button/></LinkRoot>（单 recipe，无合并冲突）。
      raised: raisedChrome,
    },
    /** 尺寸，控制高度、字号与内边距。 */
    size: {
      xs: 'h-7 gap-1 px-2 text-xs',
      sm: 'h-8 gap-1.5 px-3 text-sm',
      md: 'h-9 gap-2 px-4 text-base',
      lg: 'h-10 gap-2.5 px-6 text-lg',
    },
    // 圆角独立成轴（缺省 md = 现状 rounded-lg，全仓零视觉差）；
    // icon-only 下 full 即正圆（圆形语义由消费方组装，本轴只给形状）。
    /** 圆角，控制外框边角的圆润程度。 */
    rounded: {
      none: 'rounded-none',
      xs: 'rounded-xs',
      sm: 'rounded-sm',
      md: 'rounded-md',
      lg: 'rounded-lg',
      xl: 'rounded-xl',
      full: 'rounded-full',
    },
  },
  compoundVariants: [
    { intent: 'neutral', variant: 'solid', class: [intent.solid.neutral, intent.solidInteraction.neutral] },
    { intent: 'primary', variant: 'solid', class: [intent.solid.primary, intent.solidInteraction.primary] },
    { intent: 'success', variant: 'solid', class: [intent.solid.success, intent.solidInteraction.success] },
    { intent: 'warning', variant: 'solid', class: [intent.solid.warning, intent.solidInteraction.warning] },
    { intent: 'danger', variant: 'solid', class: [intent.solid.danger, intent.solidInteraction.danger] },
    { intent: 'info', variant: 'solid', class: [intent.solid.info, intent.solidInteraction.info] },

    { intent: 'neutral', variant: 'outline', class: [intent.outline.neutral, intent.outlineInteraction.neutral] },
    { intent: 'primary', variant: 'outline', class: [intent.outline.primary, intent.outlineInteraction.primary] },
    { intent: 'success', variant: 'outline', class: [intent.outline.success, intent.outlineInteraction.success] },
    { intent: 'warning', variant: 'outline', class: [intent.outline.warning, intent.outlineInteraction.warning] },
    { intent: 'danger', variant: 'outline', class: [intent.outline.danger, intent.outlineInteraction.danger] },
    { intent: 'info', variant: 'outline', class: [intent.outline.info, intent.outlineInteraction.info] },

    { intent: 'neutral', variant: 'ghost', class: [intent.ghost.neutral, intent.ghostInteraction.neutral] },
    { intent: 'primary', variant: 'ghost', class: [intent.ghost.primary, intent.ghostInteraction.primary] },
    { intent: 'success', variant: 'ghost', class: [intent.ghost.success, intent.ghostInteraction.success] },
    { intent: 'warning', variant: 'ghost', class: [intent.ghost.warning, intent.ghostInteraction.warning] },
    { intent: 'danger', variant: 'ghost', class: [intent.ghost.danger, intent.ghostInteraction.danger] },
    { intent: 'info', variant: 'ghost', class: [intent.ghost.info, intent.ghostInteraction.info] },

    { intent: 'neutral', variant: 'text', class: [intent.text.neutral, intent.textInteraction.neutral] },
    { intent: 'primary', variant: 'text', class: [intent.text.primary, intent.textInteraction.primary] },
    { intent: 'success', variant: 'text', class: [intent.text.success, intent.textInteraction.success] },
    { intent: 'warning', variant: 'text', class: [intent.text.warning, intent.textInteraction.warning] },
    { intent: 'danger', variant: 'text', class: [intent.text.danger, intent.textInteraction.danger] },
    { intent: 'info', variant: 'text', class: [intent.text.info, intent.textInteraction.info] },

    { intent: 'neutral', variant: 'subtle', class: [intent.subtle.neutral, intent.subtleInteraction.neutral] },
    { intent: 'primary', variant: 'subtle', class: [intent.subtle.primary, intent.subtleInteraction.primary] },
    { intent: 'success', variant: 'subtle', class: [intent.subtle.success, intent.subtleInteraction.success] },
    { intent: 'warning', variant: 'subtle', class: [intent.subtle.warning, intent.subtleInteraction.warning] },
    { intent: 'danger', variant: 'subtle', class: [intent.subtle.danger, intent.subtleInteraction.danger] },
    { intent: 'info', variant: 'subtle', class: [intent.subtle.info, intent.subtleInteraction.info] },

    { intent: 'neutral', variant: 'surface', class: [intent.surface.neutral, intent.surfaceInteraction.neutral] },
    { intent: 'primary', variant: 'surface', class: [intent.surface.primary, intent.surfaceInteraction.primary] },
    { intent: 'success', variant: 'surface', class: [intent.surface.success, intent.surfaceInteraction.success] },
    { intent: 'warning', variant: 'surface', class: [intent.surface.warning, intent.surfaceInteraction.warning] },
    { intent: 'danger', variant: 'surface', class: [intent.surface.danger, intent.surfaceInteraction.danger] },
    { intent: 'info', variant: 'surface', class: [intent.surface.info, intent.surfaceInteraction.info] },

    { intent: 'neutral', variant: 'raised', class: [intent.solid.neutral, intent.solidInteraction.neutral] },
    { intent: 'primary', variant: 'raised', class: [intent.solid.primary, intent.solidInteraction.primary] },
    { intent: 'success', variant: 'raised', class: [intent.solid.success, intent.solidInteraction.success] },
    { intent: 'warning', variant: 'raised', class: [intent.solid.warning, intent.solidInteraction.warning] },
    { intent: 'danger', variant: 'raised', class: [intent.solid.danger, intent.solidInteraction.danger] },
    { intent: 'info', variant: 'raised', class: [intent.solid.info, intent.solidInteraction.info] },
  ],
})

export const buttonRecipe = tv({
  extend: buttonBaseRecipe,
  defaultVariants: {
    intent: 'primary',
    variant: 'solid',
    size: 'md',
    rounded: 'md',
    fullWidth: false,
    uppercase: true,
  },
  variants: {
    /** 是否将文本转换为大写。 */
    uppercase: {
      true: 'uppercase',
      false: '',
    },
    /** 是否占满父容器宽度。 */
    fullWidth: {
      true: 'w-full',
      false: '',
    },
  },
})

export const iconButtonRecipe = tv({
  extend: buttonBaseRecipe,
  defaultVariants: { intent: 'neutral', variant: 'subtle', size: 'md', rounded: 'md' },
  compoundVariants: [{ class: 'aspect-square p-0' }, { variant: 'raised', class: 'motion-safe:active:translate-y-0' }],
})

export type IconButtonVariantProps = VariantProps<typeof iconButtonRecipe>
