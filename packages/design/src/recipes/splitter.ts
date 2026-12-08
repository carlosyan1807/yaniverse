import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type SplitterVariantProps = VariantProps<typeof splitterRecipe>
export type SplitterParts = RecipeParts<typeof splitterRecipe>

/**
 * 变量三层结构（scroll-area `--scroll-thickness` 两级回退同款范式；默认值机制见
 * table.ts:28-32 注释：本体不在槽位声明，`*-default` 只在 root 单点兜底，使用处两级回退）：
 *
 * - 调色板 `--splitter-indicator-color` / `-hover`：由 variant×intent 的 compoundVariants
 *   落在 **root**（不在 indicator 上——compound 落部件会被元素自身声明压过，消费侧再也
 *   无权覆盖；落 root + inline style 可整组接管）。消费侧在 root 上以 style 覆盖即胜
 *   （inline 永胜 class）。
 * - 状态 `--splitter-indicator-color-state`：trigger 的 hover / data-dragging 自变体
 *   单点赋值，indicator 与 separator 只读——新增拖拽态是 +1 行，不是 12 条 compound
 *   各写一遍 `group-hover/...`。状态 var 必须与调色板 var **不同名**：同名会被 indicator
 *   自身调色板声明压过继承链，hover 失效。
 * - 尺寸 `--splitter-trigger-size`（命中区）等：硬编码全部变量化（drawer.ts:68-70 同款
 *   理由：data-attr 变体类打不过消费侧 className；变量化后 class 与 style 双通道可覆）。
 *   负 `--splitter-trigger-inset` = -(命中区/2)：命中区骑在缝上（左右各侵入相邻面板
 * 4px），不额外挤占布局（chakra `--splitter-thumb-inset` 同款）。
 */
export const splitterRecipe = tv({
  defaultVariants: { variant: 'subtle', intent: 'neutral' },
  slots: {
    root: [
      // 默认值单点（本体由 variant / 消费侧接管，此处只兜底）
      '[--splitter-trigger-size-default:--spacing(2)]',
      '[--splitter-trigger-inset-default:--spacing(-1)]',
      '[--splitter-handle-length-default:--spacing(8)]',
      '[--splitter-handle-thickness-default:--spacing(1.5)]',
      '[--splitter-separator-thickness-default:1px]',
      '[--splitter-separator-color-default:var(--color-seam)]',
      // 调色板默认 = 现行 neutral 视觉（edge 中重档：缝线中的手柄需要存在感，
      // preset subtle 的 -ui 浅档在这里偏轻，故本 recipe 的 subtle 取 -edge 族）
      '[--splitter-indicator-color-default:var(--color-edge)]',
      '[--splitter-indicator-color-hover-default:var(--color-edge-hover)]',
    ],
    panel: '',
    resizeTrigger: [
      'group/splitter relative grid place-items-center',
      'outline-none',
      // 命中区：横栏限宽、竖栏限高（沿拖轴），垂直轴负 margin 骑缝
      'data-[orientation=horizontal]:w-(--splitter-trigger-size,var(--splitter-trigger-size-default))',
      'data-[orientation=horizontal]:mx-(--splitter-trigger-inset,var(--splitter-trigger-inset-default))',
      'data-[orientation=vertical]:h-(--splitter-trigger-size,var(--splitter-trigger-size-default))',
      'data-[orientation=vertical]:my-(--splitter-trigger-inset,var(--splitter-trigger-inset-default))',
      // 状态色单点：hover 与拖拽（zag 在 trigger 自身输出 data-dragging）都翻 hover 调色板
      'hover:[--splitter-indicator-color-state:var(--splitter-indicator-color-hover,var(--splitter-indicator-color-hover-default))]',
      'data-dragging:[--splitter-indicator-color-state:var(--splitter-indicator-color-hover,var(--splitter-indicator-color-hover-default))]',
    ],
    resizeTriggerSeparator: [
      'absolute',
      'bg-(--splitter-separator-color,var(--splitter-separator-color-default))',
      // 贴缝：横栏竖线 / 竖栏横线的内缘偏移走 fraction 50%（inset-e-1/2、inset-be-1/2）
      // ——trigger 负 margin 骑缝后盒中心即缝，50% = 半格，随 --splitter-trigger-size
      // 自动跟随（定值 4px 会在 size 被覆盖后失跟）；贯通轴 inset-y-0 / inset-x-0。
      // 另轴尺寸 0 即不可见——两向分支缺一不可
      'group-data-[orientation=horizontal]/splitter:inset-y-0',
      'group-data-[orientation=horizontal]/splitter:w-(--splitter-separator-thickness,var(--splitter-separator-thickness-default))',
      'group-data-[orientation=horizontal]/splitter:inset-e-1/2',
      'group-data-[orientation=vertical]/splitter:inset-x-0',
      'group-data-[orientation=vertical]/splitter:h-(--splitter-separator-thickness,var(--splitter-separator-thickness-default))',
      'group-data-[orientation=vertical]/splitter:inset-be-1/2',
    ],
    resizeTriggerIndicator: [
      'relative z-1 rounded-full',
      // 只读链：状态色（trigger hover/dragging 设）> 调色板（root 上 compound 设）> 默认
      'bg-(--splitter-indicator-color-state,var(--splitter-indicator-color,var(--splitter-indicator-color-default)))',
      // 手柄沿拖轴长、垂域厚；尺寸全走变量（见文件头三层说明）
      'data-[orientation=horizontal]:h-(--splitter-handle-length,var(--splitter-handle-length-default))',
      'data-[orientation=horizontal]:w-(--splitter-handle-thickness,var(--splitter-handle-thickness-default))',
      'data-[orientation=vertical]:w-(--splitter-handle-length,var(--splitter-handle-length-default))',
      'data-[orientation=vertical]:h-(--splitter-handle-thickness,var(--splitter-handle-thickness-default))',
      // 焦点环：outline-solid 不可省——trigger 的 outline-none 会置毒 --tw-outline-style
      // 且自定义属性沿 DOM 继承到此处，缺 style 声明则 outline-width/offset/color 全失效；
      // 环色同 focusRing.pseudo.default 的 edge-hover。
      // 单条件 group-focus-visible 即够：zag splitter 不产出 data-focus。
      'group-focus-visible/splitter:outline-2',
      'group-focus-visible/splitter:outline-solid',
      'group-focus-visible/splitter:outline-offset-2',
      'group-focus-visible/splitter:outline-edge-hover',
      'group-data-disabled/splitter:invisible',
    ],
  },
  variants: {
    /**
     * 指示器色阶强度。
     */
    variant: {
      /** 实色重件：`--color-<role>` 9 阶（chip/key 同款实色语义）。 */
      solid: {},
      /** 中重件：`--color-<role>-edge` 7 阶，比 preset subtle 的 -ui 浅档重一档（见 root 注释）。 */
      subtle: {},
    },
    /**
     * 语义意图，控制指示器色系。
     */
    intent: {
      neutral: {},
      primary: {},
      info: {},
      success: {},
      warning: {},
      danger: {},
    },
  },
  compoundVariants: [
    // 调色板对（base + hover）落 root；hover 态不在此处出现——trigger 单点翻状态色
    {
      variant: 'solid',
      intent: 'neutral',
      class: {
        root: [
          '[--splitter-indicator-color:var(--color-neutral)]',
          '[--splitter-indicator-color-hover:var(--color-neutral-hover)]',
        ],
      },
    },
    {
      variant: 'solid',
      intent: 'primary',
      class: {
        root: [
          '[--splitter-indicator-color:var(--color-primary)]',
          '[--splitter-indicator-color-hover:var(--color-primary-hover)]',
        ],
      },
    },
    {
      variant: 'solid',
      intent: 'info',
      class: {
        root: [
          '[--splitter-indicator-color:var(--color-info)]',
          '[--splitter-indicator-color-hover:var(--color-info-hover)]',
        ],
      },
    },
    {
      variant: 'solid',
      intent: 'success',
      class: {
        root: [
          '[--splitter-indicator-color:var(--color-success)]',
          '[--splitter-indicator-color-hover:var(--color-success-hover)]',
        ],
      },
    },
    {
      variant: 'solid',
      intent: 'warning',
      class: {
        root: [
          '[--splitter-indicator-color:var(--color-warning)]',
          '[--splitter-indicator-color-hover:var(--color-warning-hover)]',
        ],
      },
    },
    {
      variant: 'solid',
      intent: 'danger',
      class: {
        root: [
          '[--splitter-indicator-color:var(--color-danger)]',
          '[--splitter-indicator-color-hover:var(--color-danger-hover)]',
        ],
      },
    },

    {
      variant: 'subtle',
      intent: 'neutral',
      class: {
        root: [
          '[--splitter-indicator-color:var(--color-edge)]',
          '[--splitter-indicator-color-hover:var(--color-edge-hover)]',
        ],
      },
    },
    {
      variant: 'subtle',
      intent: 'primary',
      class: {
        root: [
          '[--splitter-indicator-color:var(--color-primary-edge)]',
          '[--splitter-indicator-color-hover:var(--color-primary-edge-hover)]',
        ],
      },
    },
    {
      variant: 'subtle',
      intent: 'info',
      class: {
        root: [
          '[--splitter-indicator-color:var(--color-info-edge)]',
          '[--splitter-indicator-color-hover:var(--color-info-edge-hover)]',
        ],
      },
    },
    {
      variant: 'subtle',
      intent: 'success',
      class: {
        root: [
          '[--splitter-indicator-color:var(--color-success-edge)]',
          '[--splitter-indicator-color-hover:var(--color-success-edge-hover)]',
        ],
      },
    },
    {
      variant: 'subtle',
      intent: 'warning',
      class: {
        root: [
          '[--splitter-indicator-color:var(--color-warning-edge)]',
          '[--splitter-indicator-color-hover:var(--color-warning-edge-hover)]',
        ],
      },
    },
    {
      variant: 'subtle',
      intent: 'danger',
      class: {
        root: [
          '[--splitter-indicator-color:var(--color-danger-edge)]',
          '[--splitter-indicator-color-hover:var(--color-danger-edge-hover)]',
        ],
      },
    },
  ],
})
