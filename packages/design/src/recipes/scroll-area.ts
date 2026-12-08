import { focusRing, scrollbar } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type ScrollAreaVariantProps = VariantProps<typeof scrollAreaRecipe>
export type ScrollAreaParts = RecipeParts<typeof scrollAreaRecipe>

// 语义变量缺省值统一在 root 基线声明，variant 只覆盖不兜底，消费处单级 var()
// ——应用层 style 直设同名变量即可取任意值（含 gap/offset 的非常规档位）
export const scrollAreaRecipe = tv({
  defaultVariants: {
    shadow: false,
    autoHide: false,
    hoverGrow: true,
    thickness: 'md',
    rounded: 'md',
    offsetX: 'none',
    offsetY: 'none',
    gapX: 'none',
    gapY: 'none',
    native: false,
    gutter: false,
  },
  slots: {
    root: [
      // group/scroll-area 恒在（autoHide 的 hover 锚：轨道太窄拿不到悬停）
      'group/scroll-area relative',
      '[--shadow-size-default:--spacing(16)]',
      '[--scroll-offset-x:--spacing(0)]',
      '[--scroll-offset-y:--spacing(0)]',
      '[--scroll-gap-x:--spacing(0)]',
      '[--scroll-gap-y:--spacing(0)]',
      '[--scroll-thickness:--spacing(1.5)]',
      // hoverGrow 增宽幅度
      '[--scroll-grow:--spacing(0.5)]',
    ],
    content: '',
    corner: [
      // 单轴时 machine 置 data-state=hidden
      'bg-transparent',
      'data-[state=hidden]:hidden',
      // 边距跟各轴：X 管横条侧（mb/ms）、Y 管竖条侧（me/mt）
      'ms-(--scroll-offset-x) me-(--scroll-offset-y) mt-(--scroll-offset-y) mb-(--scroll-offset-x)',
    ],
    viewport: ['size-full scrollbar-none overflow-auto', focusRing.pseudo.default],
    scrollbar: [
      // z-1 与 pinned cell 同层且 DOM 后位（契约见 tableRecipe pinned 注释）。
      // 定位/贴边由 zag inline 全包：写 absolute/inset 均为死类。
      // 自持 group 名（scroll-area- 前缀避免与应用层 group 撞名），供 thumb 取
      // 「轨道级按压态」：zag data-dragging 只覆盖拖 thumb，点轨道不进入 dragging。
      'group/scroll-area-scrollbar z-1 flex touch-none bg-ink/5 select-none',
      'transition-[opacity,background-color,width,height] duration-150',
      // 无溢出轴整条隐藏
      'not-data-overflow-x:data-[orientation=horizontal]:hidden not-data-overflow-y:data-[orientation=vertical]:hidden',
      // 交叉轴尺寸（zag 不管）读 hover 覆盖值，缺省回退 thickness；水平轨道内容纵排
      'data-[orientation=horizontal]:h-(--scroll-thickness-hover,var(--scroll-thickness)) data-[orientation=horizontal]:flex-col data-[orientation=vertical]:w-(--scroll-thickness-hover,var(--scroll-thickness))',
      // 边距消费：横条 mb/ms 跟 X，竖条 me/mt 跟 Y（RTL 自动镜像）
      'data-[orientation=horizontal]:ms-(--scroll-offset-x) data-[orientation=horizontal]:mb-(--scroll-offset-x) data-[orientation=vertical]:me-(--scroll-offset-y) data-[orientation=vertical]:mt-(--scroll-offset-y)',
    ],
    thumb: [
      // 交叉轴 size-full 填满 scrollbar；主轴长度与位移由 zag inline 控制
      'relative size-full shrink-0',
      // 位移是逐帧映射量（zag 每次 scroll 直接写 inline transform），transform 过渡
      // 会把跟手变成「速度 × 时长」的恒定滞后；故拖拽期（data-dragging）只留颜色过渡，
      // 非拖拽期才给滚动过渡。height/width 归 scrollbar（交叉轴尺寸由父级驱动）。
      'transition-[transform,color,background-color] duration-150',
      'data-dragging:transition-[color,background-color]',
      // 按压双通道：thumb 自身 :active（直按）+ 轨道 group-active（点轨道）；
      // 拖拽期 hover 被 not-data-dragging 排除，否则 hover 色压过 active。
      'bg-ink/20 group-active/scroll-area-scrollbar:bg-ink/40 hover:not-data-dragging:bg-ink/30 active:bg-ink/40',
      // 44px 触控目标只对粗指针生效；桌面端与柄等大，否则隐形条吞点击/wheel/选字
      'before:absolute before:top-1/2 before:left-1/2 before:h-full before:w-full before:-translate-x-1/2 before:-translate-y-1/2 pointer-coarse:before:min-h-11 pointer-coarse:before:min-w-11',
    ],
  },
  variants: {
    /**
     * 边缘淡出：mask 挂 viewport，由 zag data-at-* 驱动。单轴语义——双轴同屏
     * `mask-image` 后写胜（y 覆盖 x）。非滚动轴 at-* 缺席、not- 恒真，故每条
     * 规则必须带 data-overflow-* 前缀，否则误命中。
     */
    shadow: {
      true: {
        viewport: [
          'data-overflow-x:not-data-at-left:not-data-at-right:mask-[linear-gradient(to_right,transparent,black_var(--shadow-size,var(--shadow-size-default)),black_calc(100%-var(--shadow-size,var(--shadow-size-default))),transparent)]',
          'data-overflow-x:not-data-at-left:data-at-right:mask-[linear-gradient(to_right,transparent,black_var(--shadow-size,var(--shadow-size-default)))]',
          'data-overflow-x:data-at-left:not-data-at-right:mask-[linear-gradient(to_left,transparent,black_var(--shadow-size,var(--shadow-size-default)))]',
          'data-overflow-y:not-data-at-top:not-data-at-bottom:mask-[linear-gradient(to_bottom,transparent,black_var(--shadow-size,var(--shadow-size-default)),black_calc(100%-var(--shadow-size,var(--shadow-size-default))),transparent)]',
          'data-overflow-y:not-data-at-top:data-at-bottom:mask-[linear-gradient(to_bottom,transparent,black_var(--shadow-size,var(--shadow-size-default)))]',
          'data-overflow-y:data-at-top:not-data-at-bottom:mask-[linear-gradient(to_top,transparent,black_var(--shadow-size,var(--shadow-size-default)))]',
        ],
      },
      false: {},
    },
    /**
     * 自动隐藏：idle 透明，hover 进根 / 滚动 / 悬停轨道 / 拖拽时显现。hover 锚
     * root 的 group 名（轨道太窄难命中）。透明态点穿，不吞边缘点击。
     * native 下无效（无自绘轨道可藏）。
     */
    autoHide: {
      true: {
        scrollbar: [
          'pointer-events-none opacity-0 delay-600 group-hover/scroll-area:pointer-events-auto group-hover/scroll-area:opacity-100 group-hover/scroll-area:delay-0 data-dragging:pointer-events-auto data-dragging:opacity-100 data-hover:pointer-events-auto data-hover:opacity-100 data-scrolling:pointer-events-auto data-scrolling:opacity-100 data-scrolling:duration-0',
        ],
        corner: [
          'pointer-events-none opacity-0 group-hover/scroll-area:pointer-events-auto group-hover/scroll-area:opacity-100 data-hover:pointer-events-auto data-hover:opacity-100',
        ],
      },
      false: {},
    },
    /**
     * 悬停加宽：悬停轨道自身或按住时交叉轴 + --scroll-grow，移出回原宽。
     * 刻意不跟 group-hover（显隐归 autoHide，强调归本轴）。只写 hover 覆盖变量，
     * 不动 --scroll-thickness——后者推导 gutter 带，共享会带动布局抖动。
     * 触发用 CSS :hover / :active：悬停即加宽，而 data-dragging 只覆盖「拖 thumb」，
     * 纯悬停与点轨道都不进 dragging；zag 的 data-hover 实为 root hover（会串轴）。
     */
    hoverGrow: {
      true: {
        scrollbar: [
          '[@media(hover:hover)]:hover:[--scroll-thickness-hover:calc(var(--scroll-thickness)+var(--scroll-grow))]',
          'active:[--scroll-thickness-hover:calc(var(--scroll-thickness)+var(--scroll-grow))]',
        ],
      },
      false: {},
    },
    /** 滚动条粗细，联动轨道、角部与内容避让带的尺寸。 */
    thickness: {
      sm: { root: ['[--scroll-thickness:--spacing(1)]'] },
      md: { root: ['[--scroll-thickness:--spacing(1.5)]'] },
      lg: { root: ['[--scroll-thickness:--spacing(2)]'] },
    },
    /** 原生滚动条形态；自绘轨道、角部及自动隐藏、悬停加宽、内容避让失效。 */
    native: {
      true: {
        viewport: [scrollbar.native],
        scrollbar: ['hidden'],
        corner: ['hidden'],
      },
      false: {},
    },
    /** 轨道、滑块与角部的圆角。 */
    rounded: {
      none: {
        scrollbar: ['rounded-none'],
        thumb: ['rounded-none'],
        corner: ['rounded-none'],
      },
      sm: {
        scrollbar: ['rounded-sm'],
        thumb: ['rounded-sm'],
        corner: ['rounded-sm'],
      },
      md: {
        scrollbar: ['rounded-md'],
        thumb: ['rounded-md'],
        corner: ['rounded-md'],
      },
      lg: {
        scrollbar: ['rounded-lg'],
        thumb: ['rounded-lg'],
        corner: ['rounded-lg'],
      },
    },
    /**
     * 条距容器边缘的距离（条自身 margin）：X 管横条（mb 离底 / ms 离左），
     * Y 管竖条（me 离边 / mt 离顶）。双轴各写各变量，无快捷。
     * 注意它同时进入 gutter 带值，故**不产生条与内容的相对间距**（见 gap）。
     */
    offsetX: {
      none: { root: ['[--scroll-offset-x:--spacing(0)]'] },
      xs: { root: ['[--scroll-offset-x:--spacing(0.5)]'] },
      sm: { root: ['[--scroll-offset-x:--spacing(1)]'] },
      md: { root: ['[--scroll-offset-x:--spacing(1.5)]'] },
      lg: { root: ['[--scroll-offset-x:--spacing(2)]'] },
    },
    /**
     * 纵向滚动条相对容器边缘的偏移。
     */
    offsetY: {
      none: { root: ['[--scroll-offset-y:--spacing(0)]'] },
      xs: { root: ['[--scroll-offset-y:--spacing(0.5)]'] },
      sm: { root: ['[--scroll-offset-y:--spacing(1)]'] },
      md: { root: ['[--scroll-offset-y:--spacing(1.5)]'] },
      lg: { root: ['[--scroll-offset-y:--spacing(2)]'] },
    },
    /**
     * 条与内容之间的空隙：只额外加宽 gutter 的 root 带，条位置不动。
     * 必须独立于 offset——带值与条 margin 共用 offset 时两者恒等，任何取值
     * （含负值）都压不出缝。仅 gutter 生效（浮层模式无带可留）。
     * 取值 ≥ --scroll-grow 可保证 hoverGrow 变宽不压内容。
     */
    gapX: {
      none: { root: ['[--scroll-gap-x:--spacing(0)]'] },
      xs: { root: ['[--scroll-gap-x:--spacing(0.5)]'] },
      sm: { root: ['[--scroll-gap-x:--spacing(1)]'] },
      md: { root: ['[--scroll-gap-x:--spacing(1.5)]'] },
      lg: { root: ['[--scroll-gap-x:--spacing(2)]'] },
    },
    /**
     * 纵向滚动条与内容区之间的间距。
     */
    gapY: {
      none: { root: ['[--scroll-gap-y:--spacing(0)]'] },
      xs: { root: ['[--scroll-gap-y:--spacing(0.5)]'] },
      sm: { root: ['[--scroll-gap-y:--spacing(1)]'] },
      md: { root: ['[--scroll-gap-y:--spacing(1.5)]'] },
      lg: { root: ['[--scroll-gap-y:--spacing(2)]'] },
    },
    /**
     * 内容避让：root 按溢出轴留 padding 带，条落带内（zag 锚 root padding box），
     * viewport 自动缩进——任意滚动状态内容不与条重叠。
     * 带值 = offset + thickness + gap（offset 推条、gap 留缝），随三者推导。
     * native 无效，由 compoundVariants 消解。
     */
    gutter: {
      true: {
        root: [
          'data-overflow-x:pb-[calc(var(--scroll-offset-x)+var(--scroll-thickness)+var(--scroll-gap-x))]',
          'data-overflow-y:pe-[calc(var(--scroll-offset-y)+var(--scroll-thickness)+var(--scroll-gap-y))]',
        ],
      },
      false: {},
    },
  },
  compoundVariants: [
    // native × gutter：原生条自带占位，再留 root 带会成双避让错位
    { native: true, gutter: true, class: { root: 'data-overflow-x:pb-0 data-overflow-y:pe-0' } },
  ],
})
