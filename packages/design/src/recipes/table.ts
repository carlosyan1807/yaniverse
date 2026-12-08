import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type TableVariantProps = VariantProps<typeof tableRecipe>
export type TableParts = RecipeParts<typeof tableRecipe>

/**
 * 主题变量（应用层在任意祖先层设即接管；默认值由 recipe 提供）。
 *
 * - `--table-backdrop`（ui）：壳/表头底；落 Card/dialog 时由应用层覆盖。
 * - `--table-body-bg`（跟 backdrop，回退 canvas）：tbody/cell 基底兼 pin 压平基准（须不透明）。
 * - `--table-row-{striped,selected,hover,detail,grouped}-bg`：行态**最终色**（任意 CSS 颜色，含
 *   透明度；recipe 零合成）。pin 格由 `::before` 承载同一变量（sticky 遮挡须不透明实底）。
 * - `--table-row-selected-hover-bg`（可选）：选中行悬停色；缺席按选中色 70% + hover 色 30% 派生。
 * - `--table-row-current`（内部派生量，**勿直接设**）：tr 上的最终色，cell 唯一消费点。
 * - `--table-row-selected-border`（info-seam）：选中环色（段位 shadow 绘制）。
 * - `--table-gridline-color`（backdrop）：纵向分隔线色（gap-grid 美学，非描边）。
 *
 * 默认值机制：本体不在槽位声明（会阻断继承），`[--table-X-default:…]` 在 root 单点 +
 * 使用处两级回退。扫描禁令：类名须**完整字面量**，类名内部拼接禁止（会漏扫）。
 */
/** 壳/表头底与 tbody 基底（pin 压平唯一基准，须不透明）。只用 `bg-(…)` utility 写法。 */
const BACKDROP_BG = 'bg-(--table-backdrop,var(--color-ui))'
const BODY_BG = 'bg-(--table-body-bg,var(--table-backdrop,var(--color-canvas)))'

/**
 * cell shadow = **段位变量单点组合**：各轴只设自己的段位（未激活 = `0 0 0 0 transparent`），
 * 组合只在这一处 → twMerge 的 shadow 争用面为零。
 * 段序 = 绘制层序（先者在上）：环段位在行线前 → 环底界与行线同像素，换色即顶替。
 * 中性元必须合法 no-op（`0 0 0 0 transparent`）；`none` 会让整条声明作废。
 * 位置差异只设单行 var（独立变量名 + 嵌套回退，避免 twMerge 误伤）。
 */
const CELL_SHADOW =
  'shadow-[var(--table-ring-top-first-row,var(--table-ring-top,0_0_0_0_transparent)),var(--table-ring-bottom,0_0_0_0_transparent),var(--table-ring-side-last,var(--table-ring-side-first,0_0_0_0_transparent)),var(--table-row-line-shadow,inset_0_-1px_0_0_var(--color-seam))]'

/**
 * pin 边缘视觉（**data 限定**：只有 renderer 标记的边缘列生效——`data-pinned-edge`）。
 *
 * 多 pin 列时内部列不该画分隔线（边缘判定归 renderer 单源：pin 区可见列的首 / 末）。
 * 线走 cell/header 的 `::before` shadow 段位（`--table-pin-edge-shadow`），不再用
 * `::after` 独立层；这样状态层、边缘层共享一个伪元素，最多一个伪元素。
 *
 * 显隐（贴缘 / 无横向溢出）不在此处——`group/table-scroll` 标记归 data-table 装配层，
 * 经 `Container` 的 classNames 把 `--table-pin-edge-shadow` 置为 no-op（不是 opacity，
 * 不能把状态层一起隐藏）。
 */
const PIN_EDGE_START = [
  'data-[pinned-edge=start]:[--table-pin-edge-shadow:inset_-1px_0_0_var(--table-pin-edge-color,var(--color-seam))]',
  // RTL 镜像：box-shadow 没有逻辑方向；start 在 RTL 是左边
  'data-[pinned-edge=start]:rtl:[--table-pin-edge-shadow:inset_1px_0_0_var(--table-pin-edge-color,var(--color-seam))]',
] as const
const PIN_EDGE_END = [
  'data-[pinned-edge=end]:[--table-pin-edge-shadow:inset_1px_0_0_var(--table-pin-edge-color,var(--color-seam))]',
  'data-[pinned-edge=end]:rtl:[--table-pin-edge-shadow:inset_-1px_0_0_var(--table-pin-edge-color,var(--color-seam))]',
] as const

/**
 * 行态最终色：**tr 设一个变量，cell 继承消费**（唯一真值）。
 *
 * - 规则挂 tbody（body 槽）→ 只命中表体行；thead/footer 的 `Table.Row` 天然排除。
 * - `> tr { --table-row-current: initial }` 基座重置：嵌套表不继承外层色。
 * - 优先级一律由**选择器特异度**表达（不依赖输出顺序）：持久态 0,2,0；选中×分组 0,3,0；
 *   选中行 hover 0,3,0；其余行统一 hover 0,3,0（`:not` 守卫）；选中×分组+hover 0,4,0。
 *   **禁止**新增同特异度的竞争者（同分即落入源序赌博）。
 * - 条纹只注入「参与交替着色」的行 → `data-parity=even` 一条规则即可。
 * - 布尔行态属性是**存在性**语义（`dataAttr(x)`：true 落空串、false 不落）→ 选择器不带值。
 */
const ROW_STATE_VARS = [
  '[&>tr]:[--table-row-current:initial]',
  '[&>tr[data-parity=even]]:[--table-row-current:var(--table-row-striped-bg,var(--table-row-striped-bg-default))]',
  '[&>tr[data-grouped]]:[--table-row-current:var(--table-row-grouped-bg,var(--table-row-grouped-bg-default))]',
  '[&>tr[data-detail]]:[--table-row-current:var(--table-row-detail-bg,var(--table-row-detail-bg-default))]',
  // 组行可被选中（tanstack 默认允许）：组行色压选中色（既有语义）
  '[&>tr[data-selected][data-grouped]]:[--table-row-current:var(--table-row-grouped-bg,var(--table-row-grouped-bg-default))]',
  // 选中行独有 hover：派生自选中色本体（覆盖 `--table-row-selected-bg` 即联动，
  // 覆盖 `--table-row-selected-hover-bg` 整值则接管）
  '[@media(hover:hover)]:[&>tr[data-selected]:hover]:[--table-row-current:var(--table-row-selected-hover-bg,color-mix(in_srgb,var(--table-row-selected-bg,var(--table-row-selected-bg-default))_70%,var(--table-row-hover-bg,var(--table-row-hover-bg-default))))]',
  // 选中 × 分组 + hover：同值，特异度 0,4,0 压上面的复合规则
  '[@media(hover:hover)]:[&>tr[data-selected][data-grouped]:hover]:[--table-row-current:var(--table-row-selected-hover-bg,color-mix(in_srgb,var(--table-row-selected-bg,var(--table-row-selected-bg-default))_70%,var(--table-row-hover-bg,var(--table-row-hover-bg-default))))]',
  // 其余行统一 hover（压 parity/grouped/detail）+ 触屏守卫
  '[@media(hover:hover)]:[&>tr:hover:not([data-selected])]:[--table-row-current:var(--table-row-hover-bg,var(--table-row-hover-bg-default))]',
] as const
/** 行态色唯一消费点（body 行）：无行态时透明 */
const ROW_CURRENT_BG = '[&>tr]:bg-(--table-row-current,transparent)'
/** 列状态色消费点（普通 cell）：只有 highlight 标记的列才着色，行态在 tr 上透出 */
const COLUMN_HIGHLIGHTED_BG = '[&[data-column-highlighted]:not([data-pinned])]:bg-(--table-column-state-bg,transparent)'
/** 列头状态层：before 叠在 hover/pressed 底色上，避免 background-color 互斥 */
const HEADER_STATE_LAYER = [
  'before:pointer-events-none',
  'before:absolute',
  'before:inset-0',
  'before:-z-1',
  'before:rounded-[inherit]',
  'data-column-highlighted:before:bg-(--table-column-state-bg,transparent)',
  'before:shadow-(--table-pin-edge-shadow,0_0_0_0_transparent)',
  'before:transition-shadow',
] as const
/**
 * pin cell 选中环：环段必须画在 before 的 row 底色之上；cell 自身的环会被 before
 * 的半透明行态色压暗（选择列默认 pinned，姓名列不 pin，视觉差来自此层序）。
 * 类必须保持为完整静态字符串，否则 Tailwind 扫描不到（不能用模板拼接）。
 */
const PIN_CELL_STATE_LAYER = [
  'before:pointer-events-none',
  'before:absolute',
  'before:inset-0',
  'before:-z-1',
  'before:rounded-[inherit]',
  'before:bg-(--table-row-current,transparent)',
  'before:shadow-[var(--table-pin-edge-shadow,0_0_0_0_transparent),var(--table-ring-top-first-row,var(--table-ring-top,0_0_0_0_transparent)),var(--table-ring-bottom,0_0_0_0_transparent),var(--table-ring-side-last,var(--table-ring-side-first,0_0_0_0_transparent))]',
  'before:transition-shadow',
] as const
/** pin cell 的列状态填充：edge 在前，整格 column 在中，选中环最后 */
const PIN_CELL_HIGHLIGHTED_LAYER =
  'data-column-highlighted:before:shadow-[var(--table-pin-edge-shadow,0_0_0_0_transparent),inset_0_0_0_9999px_var(--table-column-state-bg,transparent),var(--table-ring-top-first-row,var(--table-ring-top,0_0_0_0_transparent)),var(--table-ring-bottom,0_0_0_0_transparent),var(--table-ring-side-last,var(--table-ring-side-first,0_0_0_0_transparent))]'

/** gridline 层（只有 body cell 参与；末列清层） */
const CELL_GRID_LAYER =
  '[--table-cell-grid-layer:linear-gradient(to_right,transparent_calc(100%-1px),var(--table-gridline-color,var(--table-backdrop,var(--color-surface)))_0)]'
/** gridline 消费点：未开启时为 none */
const CELL_GRID_IMAGE = 'bg-(image:--table-cell-grid-layer,none)'

/**
 * 选中态配方（`selectedStyle` 轴）：
 * - 色源由 `selectedIntent` 落两档变量（`--table-row-selected-hue` 3 阶 / `-faint` 1 阶），
 *   档位语义对齐 callout/badge 的 variant（subtle/outline/surface）。
 * - `subtle` = 底色（无环）；`outline` = 极淡底色 + 环；`surface` = 底色 + 环；`none` = 全无。
 * - 选中底色的**消费**（`--table-row-current` 注入）也在这里，`none` 时不注入。
 */
const SELECTED_BG_STRONG =
  '[--table-row-selected-bg-default:color-mix(in_srgb,var(--table-row-selected-hue),transparent)]'
const SELECTED_BG_FAINT =
  '[--table-row-selected-bg-default:color-mix(in_srgb,var(--table-row-selected-hue-faint),transparent)]'
const SELECTED_ROW_VAR =
  '[&>tr[data-selected]]:[--table-row-current:var(--table-row-selected-bg,var(--table-row-selected-bg-default))]'
/** 选中环段位（`outline` / `surface` 共用；上界属上一行 → 外阴影，首行退化 inset） */
const SELECTED_RING = [
  '[&>tr[data-selected]>td]:[--table-ring-current:var(--table-row-selected-border,var(--table-row-selected-border-default))]',
  '[&>tr[data-selected]>td]:[--table-ring-top:0_-1px_0_0_var(--table-ring-current)]',
  '[&>tr[data-selected]>td]:[--table-ring-bottom:inset_0_-1px_0_0_var(--table-ring-current)]',
  '[&>tr[data-selected]>td:first-child]:[--table-ring-side-first:inset_1px_0_0_0_var(--table-ring-current)]',
  '[&>tr[data-selected]>td:last-child]:[--table-ring-side-last:inset_-1px_0_0_0_var(--table-ring-current)]',
  '[&>tr[data-selected]:not([hidden]):first-child>td]:[--table-ring-top-first-row:inset_0_1px_0_0_var(--table-ring-current)]',
] as const

/**
 * pin 结构基座：sticky 定位 + 层级（契约 pin column = pin cell = scrollbar = z-1）。
 * `isolate` 建立 stacking context，让 `::before` 的负 z 只落在自身背景之上。
 */
const PIN_BASE = ['sticky', 'z-1', 'isolate'] as const
/** 行线关闭（**中性段注入**：只清行线段位，组合类其余段位照常生效；`shadow-none` 会替换整值，禁用） */
const LINE_OFF = '[--table-row-line-shadow:0_0_0_0_transparent]'

export const tableRecipe = tv({
  defaultVariants: {
    density: 'md',
    gridLines: false,
    fillHeight: false,
    rounded: true,
    appearance: 'card',
    selectedIntent: 'info',
    selectedStyle: 'surface',
  },
  slots: {
    root: [
      'relative grid w-full min-w-0 grid-cols-[minmax(0,1fr)] gap-3 overflow-clip',
      BACKDROP_BG,
      // 出厂配方（应用层覆盖本体即接管；`-default` 只承载默认值）
      '[--table-row-striped-bg-default:color-mix(in_srgb,var(--color-seam)_30%,transparent)]',
      '[--table-row-hover-bg-default:color-mix(in_srgb,var(--color-ui-hover)_30%,transparent)]',
      '[--table-row-detail-bg-default:color-mix(in_srgb,var(--color-surface)_40%,transparent)]',
      '[--table-row-grouped-bg-default:color-mix(in_srgb,var(--color-surface)_60%,transparent)]',
      // 列状态色：单一消费变量；只有 `data-column-highlighted` 的 th/td 才着色。
      '[--table-column-state-bg:color-mix(in_srgb,var(--color-ui-active-a)_40%,transparent)]',
      // 展开缩进步长（tree-view 同值同构；density 不分档——缩进是横向层级语义）
      '[--table-indent-size:--spacing(4)]',
    ],
    // 布局模式与铺满基线属设计系统契约（列宽受控 / pin sticky 偏移 / 弹性列摊派都依赖
    // fixed；`w-full` 铺满容器；对齐走逻辑属性，RTL 自动镜像）
    content: 'w-full table-fixed border-separate border-spacing-0 overflow-clip text-start text-sm',
    caption: 'mt-4 text-sm text-ink-dim',
    header: ['sticky top-0 z-10', BACKDROP_BG],
    columnHeader: [
      'group/table-column-header',
      'relative isolate text-start align-middle text-sm font-medium whitespace-nowrap text-ink-dim transition-[padding,background-color]',
      HEADER_STATE_LAYER,
      'data-interactive:cursor-pointer',
      'data-hovered:bg-ui-hover',
      'data-pressed:bg-ui-active',
      'focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-edge-hover focus-visible:outline-solid',
      CELL_SHADOW,
    ],
    // 列头内容容器：th 不能设 flex（table-cell 盒类型会变），Main/Aside 的父级。
    // 由消费方显式输出（`Table.ColumnHeaderContent`；data-table 的 ColumnHeaderContent
    // 组装 Main/Aside/Resizer）——解剖学归消费方，槽名让 classNames/styles 可达。
    columnHeaderContent: 'flex size-full items-center px-3',
    // 列头主区：可压缩；文案先截断，排序指示器后收缩
    columnHeaderMain: 'flex h-full min-w-0 flex-1 items-center gap-1 data-sorted:text-ink',
    // 列头尾区：filter/menu 固定簇
    columnHeaderAside: 'flex shrink-0 items-center',
    // 列头悬浮控件：隐藏但保留占宽，hover / 焦点 / 菜单展开时显形
    columnHeaderReveal: [
      'flex shrink-0 items-center',
      'pointer-events-none invisible',
      'group-hover/table-column-header:pointer-events-auto group-hover/table-column-header:visible',
      'group-focus-within/table-column-header:pointer-events-auto group-focus-within/table-column-header:visible',
      'group-has-aria-expanded/table-column-header:pointer-events-auto group-has-aria-expanded/table-column-header:visible',
      'data-[visibility=always]:pointer-events-auto data-[visibility=always]:visible',
    ],
    // 空槽：行态规则全在 body 槽，thead/footer 的 `Table.Row` 天然不命中
    row: '',
    // 末行去线（选中行也去）与详情行去线。
    // ⚠️ 必须整串字面量：`${LINE_OFF}` 拼接会让扫描器提不出候选（类名内部碎片）。
    body: [
      BODY_BG,
      ...ROW_STATE_VARS,
      ROW_CURRENT_BG,
      '[&>tr:not([hidden]):last-of-type>td]:[--table-row-line-shadow:0_0_0_0_transparent]',
      '[&>tr[data-detail][hidden]>td]:[--table-row-line-shadow:0_0_0_0_transparent]',
    ],
    cell: [
      'px-3 py-2 align-middle transition-[padding]',
      CELL_SHADOW,
      // gridline 走 background-image；列状态色走 background-color，行态在 tr 上透出
      CELL_GRID_IMAGE,
      COLUMN_HIGHLIGHTED_BG,
      // 详情格去衬垫（衬垫唯一归应用层内容自包）
      '[tr[data-detail]_&]:p-0',
    ],
    footer: ['font-medium text-ink-dim', BACKDROP_BG, '[&>tr>td]:[--table-row-line-shadow:0_0_0_0_transparent]'],
    // 展开触发钮缩进：步长归 root 的 --table-indent-size，深度由组件给纯数字（--table-depth）
    expandTrigger: 'ms-[calc(var(--table-indent-size)*var(--table-depth,0))]',
    // 方向着色由子槽 data-current 驱动（presence：命中即当前方向，未命中不落属性）
    sortIndicator: 'ms-1 flex shrink-0 flex-col overflow-hidden transition-colors',
    sortIndicatorAsc: '-mb-1 text-edge data-current:text-ink-dim',
    sortIndicatorDesc: '-mt-1 text-edge data-current:text-ink-dim',
    // 空态占位 tbody：display 不得偏离 table-row-group（否则 colspan 失效整行坍缩）
    empty: '',
    // 空态格：去内边距（占位行不参与行线/密度节奏）
    emptyCell: 'px-0 py-0',
    // 空态内容容器：插画/文案垂直居中
    emptyContent: 'flex flex-col items-center justify-center gap-2 py-12 text-sm text-ink-dim',
    // 加载遮罩（纯受控哑件）
    loading: 'absolute inset-0 z-overlay flex items-center justify-center gap-1 bg-surface/60 text-sm text-ink-dim',
  },
  variants: {
    // 合并序 = slots → variants（**键序即覆盖序**，勿随意重排）；同组互斥类靠此序裁决
    /** 密度，控制行高与单元格留白。 */
    density: {
      sm: { root: 'px-1 pb-1', columnHeader: 'h-8', cell: 'py-1' },
      md: { root: 'px-1.5 pb-1.5', columnHeader: 'h-10' },
      lg: { root: 'px-2 pb-2', columnHeader: 'h-12', cell: 'py-3' },
    },
    // 纵向分隔只落 body 格（表头纵分隔归 resizer；末列不画线）；线走 background-image
    // （零占位），颜色默认 backdrop —— padding 间隙 + backdrop 色即 gap-grid 美学，非描边。
    /** 是否绘制表体纵向网格线。 */
    gridLines: {
      true: {
        cell: [CELL_GRID_LAYER, 'last:[--table-cell-grid-layer:none]'],
      },
    },
    // 选中态两轴（配方见常量区 SELECTED_*）：
    // - `selectedIntent`：色系（六 intent，与 badge/callout 同一枚举）→ 落色源变量
    // - `selectedStyle`：形态档位（对齐 variant 命名）→ 落底色阶与环/条
    // 两者由 compoundVariants 展开；值类留空，避免与 compound 争同组属性。
    /** 选中行的语义意图，控制选中状态的色系。 */
    selectedIntent: {
      neutral: {},
      primary: {},
      info: {},
      success: {},
      warning: {},
      danger: {},
    },
    /** 选中行的视觉样式，控制底色与描边的组合。 */
    selectedStyle: {
      subtle: {},
      outline: {},
      surface: {},
      none: {},
    },
    // pin = sticky + 不透明实底（cell 取 body 底、th 取 backdrop）+ ::before 状态/边缘层 + 贴缘显隐。
    // 层级契约 pin column = pin cell = scrollbar = z-1（无 z 时 paint 按 DOM 树序，滚过的
    // 业务 th 会反盖 pin th）；thead 整层 z-10 保纵向覆盖。
    /** 固定列方向，控制列在横向滚动时的停靠侧。 */
    pinned: {
      start: {
        columnHeader: [PIN_BASE, BACKDROP_BG, PIN_EDGE_START],
        cell: [PIN_BASE, BODY_BG, PIN_CELL_STATE_LAYER, PIN_CELL_HIGHLIGHTED_LAYER, PIN_EDGE_START],
      },
      end: {
        columnHeader: [PIN_BASE, BACKDROP_BG, PIN_EDGE_END],
        cell: [PIN_BASE, BODY_BG, PIN_CELL_STATE_LAYER, PIN_CELL_HIGHLIGHTED_LAYER, PIN_EDGE_END],
      },
    },
    // root 占满祖先剩余高度（单行 1fr 让 scrollContainer 撑满内滚）
    /** 是否撑满父容器的可用高度。 */
    fillHeight: { true: { root: 'h-full min-h-0 flex-1 grid-rows-[minmax(0,1fr)]' } },
    // 壳与内容四角圆角（消费方按有无壳关闭）。表体首/末**可见**行四角无条件圆角；
    // `not([hidden])` 守卫防骨架前置。
    /** 是否使用圆角外壳。 */
    rounded: {
      true: {
        root: 'rounded-lg',
        // 顶角 = 首可见行，底角 = 末可见行（`last-of-type` 判法见 body 槽）
        body: [
          '[&>tr:not([hidden]):first-child>td:first-child]:rounded-ss-lg',
          '[&>tr:not([hidden]):first-child>td:last-child]:rounded-se-lg',
          '[&>tr:not([hidden]):last-of-type>td:first-child]:rounded-es-lg',
          '[&>tr:not([hidden]):last-of-type>td:last-child]:rounded-ee-lg',
        ],
      },
    },
    // 壳预设：card 嵌入壳 / plain 去壳底（圆角正交保留；pin+plain 需应用层设 backdrop）。
    // 去表头行线用 `LINE_OFF` 中性段注入——`shadow-none` 会替换整条组合值，禁用。
    /** 外壳外观，控制表格是否带卡片容器。 */
    appearance: {
      card: { columnHeader: [LINE_OFF] },
      plain: {
        root: ['bg-transparent'],
        header: ['bg-transparent'],
        body: ['bg-transparent'],
        footer: ['bg-transparent'],
        columnHeader: [LINE_OFF],
      },
    },
  },
  // 选中态展开：色系（intent）× 形态（style）。色源变量在 root 上落一次，形态只派生
  // 底色阶与环——避免 6×3 的组合爆炸。全部为完整字面量（扫描约束）。
  compoundVariants: [
    {
      selectedIntent: 'neutral',
      class: {
        body: [
          '[--table-row-selected-hue:var(--color-ui)]',
          '[--table-row-selected-hue-faint:var(--color-canvas)]',
          '[--table-row-selected-border-default:var(--color-seam)]',
        ],
      },
    },
    {
      selectedIntent: 'primary',
      class: {
        body: [
          '[--table-row-selected-hue:var(--color-primary-ui)]',
          '[--table-row-selected-hue-faint:var(--color-primary-canvas)]',
          '[--table-row-selected-border-default:var(--color-primary-seam)]',
        ],
      },
    },
    {
      selectedIntent: 'info',
      class: {
        body: [
          '[--table-row-selected-hue:var(--color-info-ui)]',
          '[--table-row-selected-hue-faint:var(--color-info-canvas)]',
          '[--table-row-selected-border-default:var(--color-info-seam)]',
        ],
      },
    },
    {
      selectedIntent: 'success',
      class: {
        body: [
          '[--table-row-selected-hue:var(--color-success-ui)]',
          '[--table-row-selected-hue-faint:var(--color-success-canvas)]',
          '[--table-row-selected-border-default:var(--color-success-seam)]',
        ],
      },
    },
    {
      selectedIntent: 'warning',
      class: {
        body: [
          '[--table-row-selected-hue:var(--color-warning-ui)]',
          '[--table-row-selected-hue-faint:var(--color-warning-canvas)]',
          '[--table-row-selected-border-default:var(--color-warning-seam)]',
        ],
      },
    },
    {
      selectedIntent: 'danger',
      class: {
        body: [
          '[--table-row-selected-hue:var(--color-danger-ui)]',
          '[--table-row-selected-hue-faint:var(--color-danger-canvas)]',
          '[--table-row-selected-border-default:var(--color-danger-seam)]',
        ],
      },
    },
    // 形态：subtle = 底色；surface = 底色 + 环；outline = 极淡底色 + 环；none = 不注入任何选中视觉
    {
      selectedStyle: 'subtle',
      class: { body: [SELECTED_BG_STRONG, SELECTED_ROW_VAR] },
    },
    {
      selectedStyle: 'outline',
      class: { body: [SELECTED_BG_FAINT, SELECTED_ROW_VAR, ...SELECTED_RING] },
    },
    {
      selectedStyle: 'surface',
      class: { body: [SELECTED_BG_STRONG, SELECTED_ROW_VAR, ...SELECTED_RING] },
    },
  ],
})
