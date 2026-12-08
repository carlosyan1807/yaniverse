import { focusRing, motion, overlay } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type DrawerVariantProps = VariantProps<typeof drawerRecipe>
export type DrawerParts = RecipeParts<typeof drawerRecipe>

export const drawerRecipe = tv({
  defaultVariants: { size: 'md', rounded: 'xl' },
  slots: {
    root: '',
    trigger: focusRing.pseudo.default,
    backdrop: ['fixed inset-0 bg-black/40', overlay.zBackdrop, motion.open.fade, motion.closed.fade],
    positioner: [
      'fixed inset-0 flex overscroll-none',
      overlay.zPositioner,
      // 方向 = 单轴对齐；与交叉轴尺寸正交，互斥组不得再写 stretch（同 specificity 后者会压死方向值）
      'data-[swipe-direction=up]:items-start',
      'data-[swipe-direction=down]:items-end',
      'data-[swipe-direction=left]:justify-start',
      'data-[swipe-direction=right]:justify-end',
    ],
    content: [
      'relative flex flex-col bg-surface shadow-lg outline-none',
      overlay.zContent,
      'px-5',
      // 尺寸走 CSS 变量：方向变体只设变量，base 类消费变量。
      // 变量通道的理由：data-attr 变体类在 tailwind-merge 中独立成组，消费侧 width class
      // 打不过 `[data-swipe-direction=…]:w-full`（specificity 高）；变量赋值不占 group，双通道出口：
      // className="w-128"（同组后者胜）或 style={{ '--drawer-panel-width': '28rem' }}
      // 命名注意：machine 在 inline style 注入 --drawer-height / --drawer-frontmost-height /
      // --drawer-translate-* 家族，本地尺寸变量必须避开（--drawer-panel-* 前缀）
      '[[data-swipe-direction=up],[data-swipe-direction=down]]:[--drawer-panel-width:100%]',
      '[[data-swipe-direction=left],[data-swipe-direction=right]]:[--drawer-panel-height:100%]',
      'w-(--drawer-panel-width,auto)',
      'h-(--drawer-panel-height,auto)',
      '[--slide-distance:100%]',
      // '[[data-swipe-direction=up],[data-swipe-direction=down]]:max-h-[96svh]',
      // '[[data-swipe-direction=left],[data-swipe-direction=right]]:max-w-[96svw]',

      'data-[state=closed]:animate-out data-[state=open]:animate-in',
      'data-[state=closed]:fade-out data-[state=open]:fade-in',
      'data-[swipe-direction=up]:slide-in-from-top',
      'data-[swipe-direction=up]:slide-out-to-top',
      'data-[swipe-direction=down]:slide-in-from-bottom',
      'data-[swipe-direction=down]:slide-out-to-bottom',
      'data-[swipe-direction=left]:slide-in-from-left',
      'data-[swipe-direction=left]:slide-out-to-left',
      'data-[swipe-direction=right]:slide-in-from-right',
      'data-[swipe-direction=right]:slide-out-to-right',
      '[[data-swipe-direction=up],[data-swipe-direction=left]]:rounded-ss-none',
      '[[data-swipe-direction=up],[data-swipe-direction=right]]:rounded-es-none',
      '[[data-swipe-direction=down],[data-swipe-direction=left]]:rounded-se-none',
      '[[data-swipe-direction=down],[data-swipe-direction=right]]:rounded-ee-none',
    ],
    title: 'text-lg font-semibold text-ink',
    description: 'text-sm text-ink-dim',
    closeTrigger: ['absolute inset-e-3 top-3 rounded-sm p-1 text-ink-dim hover:text-ink', focusRing.pseudo.tight],
    grabber: 'flex justify-center py-2',
    grabberIndicator: 'h-1 w-10 rounded-full bg-seam',
    swipeArea: '',
    indent: '',
    indentBackground: '',
    stack: '',
  },
  variants: {
    /** 抽屉尺寸，控制面板在滑动方向上的宽度或高度。 */
    size: {
      // 尺寸同样走 --drawer-panel-* 变量：data-attr 变体类在 tailwind-merge 中独立成组，
      // 消费侧 width class 打不过变体 utility；变量化后 size 只设变量，
      // className 通道（普通类同组后者胜）与 style 内联通道均可覆盖。
      // clamp(min, sv%, max)：viewport 4:3→32:9 全适配，小屏保底、大屏封顶
      xs: {
        content: [
          '[[data-swipe-direction=up],[data-swipe-direction=down]]:[--drawer-panel-height:clamp(10rem,25svh,14rem)]',
          '[[data-swipe-direction=right],[data-swipe-direction=left]]:[--drawer-panel-width:clamp(16rem,20svw,20rem)]',
        ],
      },
      sm: {
        content: [
          '[[data-swipe-direction=up],[data-swipe-direction=down]]:[--drawer-panel-height:clamp(14rem,35svh,20rem)]',
          '[[data-swipe-direction=right],[data-swipe-direction=left]]:[--drawer-panel-width:clamp(20rem,25svw,24rem)]',
        ],
      },
      md: {
        content: [
          '[[data-swipe-direction=up],[data-swipe-direction=down]]:[--drawer-panel-height:clamp(20rem,50svh,28rem)]',
          '[[data-swipe-direction=right],[data-swipe-direction=left]]:[--drawer-panel-width:clamp(24rem,45svw,44rem)]',
        ],
      },
      lg: {
        content: [
          '[[data-swipe-direction=up],[data-swipe-direction=down]]:[--drawer-panel-height:clamp(28rem,65svh,36rem)]',
          '[[data-swipe-direction=right],[data-swipe-direction=left]]:[--drawer-panel-width:clamp(32rem,45svw,42rem)]',
        ],
      },
      xl: {
        content: [
          '[[data-swipe-direction=up],[data-swipe-direction=down]]:[--drawer-panel-height:clamp(36rem,80svh,48rem)]',
          '[[data-swipe-direction=right],[data-swipe-direction=left]]:[--drawer-panel-width:clamp(42rem,60svw,56rem)]',
        ],
      },
      almost: {
        content: [
          '[[data-swipe-direction=up],[data-swipe-direction=down]]:[--drawer-panel-height:96svh]',
          '[[data-swipe-direction=right],[data-swipe-direction=left]]:[--drawer-panel-width:96svw]',
        ],
      },
      full: {
        content: [
          '[[data-swipe-direction=up],[data-swipe-direction=down]]:[--drawer-panel-height:100svh]',
          '[[data-swipe-direction=right],[data-swipe-direction=left]]:[--drawer-panel-width:100svw]',
        ],
      },
    },
    /** 抽屉面板圆角。 */
    rounded: {
      none: {
        content: 'rounded-none',
      },
      xs: {
        content: [
          '[[data-swipe-direction=up],[data-swipe-direction=left]]:rounded-ee-xs',
          '[[data-swipe-direction=up],[data-swipe-direction=right]]:rounded-es-xs',
          '[[data-swipe-direction=down],[data-swipe-direction=left]]:rounded-se-xs',
          '[[data-swipe-direction=down],[data-swipe-direction=right]]:rounded-ss-xs',
        ],
      },
      sm: {
        content: [
          '[[data-swipe-direction=up],[data-swipe-direction=left]]:rounded-ee-sm',
          '[[data-swipe-direction=up],[data-swipe-direction=right]]:rounded-es-sm',
          '[[data-swipe-direction=down],[data-swipe-direction=left]]:rounded-se-sm',
          '[[data-swipe-direction=down],[data-swipe-direction=right]]:rounded-ss-sm',
        ],
      },
      md: {
        content: [
          '[[data-swipe-direction=up],[data-swipe-direction=left]]:rounded-ee-md',
          '[[data-swipe-direction=up],[data-swipe-direction=right]]:rounded-es-md',
          '[[data-swipe-direction=down],[data-swipe-direction=left]]:rounded-se-md',
          '[[data-swipe-direction=down],[data-swipe-direction=right]]:rounded-ss-md',
        ],
      },
      lg: {
        content: [
          '[[data-swipe-direction=up],[data-swipe-direction=left]]:rounded-ee-lg',
          '[[data-swipe-direction=up],[data-swipe-direction=right]]:rounded-es-lg',
          '[[data-swipe-direction=down],[data-swipe-direction=left]]:rounded-se-lg',
          '[[data-swipe-direction=down],[data-swipe-direction=right]]:rounded-ss-lg',
        ],
      },
      xl: {
        content: [
          '[[data-swipe-direction=up],[data-swipe-direction=left]]:rounded-ee-xl',
          '[[data-swipe-direction=up],[data-swipe-direction=right]]:rounded-es-xl',
          '[[data-swipe-direction=down],[data-swipe-direction=left]]:rounded-se-xl',
          '[[data-swipe-direction=down],[data-swipe-direction=right]]:rounded-ss-xl',
        ],
      },
    },
  },
})
