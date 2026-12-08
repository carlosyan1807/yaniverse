import { focusRing, labelBase } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import { checkboxRecipe } from './checkbox.ts'
import type { RecipeParts } from './types.ts'

export type TreeViewVariantProps = VariantProps<typeof treeViewRecipe>
export type TreeViewParts = RecipeParts<typeof treeViewRecipe>

const checkbox = checkboxRecipe()

/**
 * 选中色板须逐字面量写死——Tailwind 扫描源码候选，运行时拼接的类名不会生成
 * utility（checkbox 侧同纪律：per-intent 调 `checkbox.control({ intent })` 而非拼串）。
 * `solid` 镜像 preset `intent.solid`（preset 是裸类，前缀不能整块贴，
 * `text-on-*` 会漏前缀致未选中变色）；`subtle` 刻意换 `-ink` 阶字：preset
 * `intent.subtle` 配 `-ink-dim`，选中行不能比常态行更弱，故底取 `-ui-active`
 * 加深档、字提至 ink 阶（ghostInteraction「交互才进 -ink」同语言）。中性两档
 * 同取 `bg-ui-active + text-ink`（field.ts subtle.neutral 先例）。
 *
 * 槽位分工：选中底染 Indicator 双槽（`-z-1` 空 div，`text-*` 挂它零作用——文字在
 * Text 槽，兄弟非后代，继承不到），选中字染行体双槽（item/branchControl）。
 * 行体"零选中底色"（调用方拼装决定论：不拼 Indicator=无选中底），文字升阶归行体。
 */

// zag --depth 从 1 起，顶层归零；ps 经 offset 算式，pe/py/gap 经变量（size 档定值）
const depthOffsetVars = [
  '[--tree-depth:calc(var(--depth)-1)]',
  '[--tree-indentation-offset:calc(var(--tree-indentation)*var(--tree-depth))]',
  '[--tree-offset:calc(var(--tree-padding-inline)+var(--tree-indentation-offset))]',
] as const

export const treeViewRecipe = tv({
  defaultVariants: { variant: 'subtle', intent: 'neutral', size: 'md', rounded: 'md', indicatorFit: 'flush' },
  slots: {
    root: 'flex w-full flex-col gap-2',
    label: labelBase,
    // --tree-* 变量系（对齐 chakra 算式，panda token 换字面量）：
    // indent-size 每层固定份；icon-size 图标尺寸 + guide 居中基准 + item-content 道宽；
    // indentation 每层步长；item-gap 行内 gap（ItemContent 根消费，行体 compound 不再自设 gap）；
    // padding 行 pe/py + offset 基准
    tree: [
      'flex flex-col gap-1',
      '[--tree-icon-size:1.25em]',
      '[--tree-indent-size:1rem]',
      '[--tree-item-gap:0.25rem]',
      '[--tree-indentation:calc(var(--tree-indent-size)+var(--tree-icon-size)*0.5)]',
      '[&_svg]:size-(--tree-icon-size) [&_svg]:shrink-0',
      // item-content 组 flag（整树一组：跨层文案左缘对齐；leaf 行无 before 道，
      // 经恒等 ps 补偿与 branch 行文案对齐——chakra/finder 同律）。
      'has-data-item-content-before:[--item-gutter-before:1]',
      'has-data-item-content-leading:[--item-gutter-leading:1]',
      'has-data-item-content-after:[--item-gutter-after:1]',
    ],
    item: 'relative',
    // 裸文本宿主：占满行剩余宽（flex-1）+ 截断保护（min-w-0）。用 ItemContent 装配
    // 的行不走此槽（IC 根自带 flex-1，见 IC recipe）。
    itemText: 'min-w-0 flex-1',
    // 伪 v6 NodeIndicator（v5 注册表 customParts 桥接，实现见 tree-view-node-indicator.tsx）：
    // 行选中底 + hover 背景的单一层（同时承担 hover 与 selected，宽度天然同轴）。
    // 色：未选中 hover 显 ui-hover；选中走 variant×intent 矩阵的 data-selected:bg-*。
    // 几何吃 --tree-indicator-start（indicatorFit 轴）；pointer-events-none 不接事件。
    // v5 Ark 视觉 part 空壳占位（生成器要求全覆盖；公共面经 registry omit 移除、不使用）：
    // v6 升级（NodeIndicator 原生）后删除本两行
    itemIndicator: '',
    branchIndicator: '',
    nodeIndicator:
      'pointer-events-none absolute inset-y-0 inset-s-(--tree-indicator-start,0) inset-e-0 -z-1 transition-all not-data-selected:group-hover/tree-view-node:bg-ui-hover',
    branch: 'relative',
    // 开合按钮（行首，expandOnClick=false 时的选择性开合交互；zag 未挂 tabIndex，
    // 键盘开合走行体 branchControl 的展开态切换，本槽不宣称"键盘可达"）：
    // chevron 语义正位，open 顺时针 90°（▸→▾），过渡跟行 transition。
    branchTrigger: ['inline-flex shrink-0 items-center', 'transition-transform data-[state=open]:rotate-90'],
    branchControl: 'relative',
    branchText: 'min-w-0 flex-1',
    branchContent: [
      'relative mt-1 flex flex-col gap-1',
      'motion-safe:data-[state=open]:animate-expand-height',
      'motion-safe:data-[state=closed]:animate-collapse-height',
      'motion-reduce:animate-none',
    ],
    // 线穿 chevron 中心：offset 自算（guide 与行叔侄，继承不到行的变量，只吃 Branch 的 --depth + tree 的 --tree-*）
    branchIndentGuide: [
      depthOffsetVars,
      // 定位走变量（默认穿 chevron 中心）；app 覆盖 `--tree-guide-inset` 即改位置
      // （style 内联最稳，如 `var(--tree-offset)` 贴内容左缘 / `0px` 贴行首）。
      '[--tree-guide-inset:calc(var(--tree-offset)+var(--tree-icon-size)*0.5)]',
      'pointer-events-none absolute inset-s-(--tree-guide-inset) z-1 h-full w-px bg-edge',
    ],
    nodeCheckbox: [checkbox.control(), '**:[svg]:size-[0.875em]'],
    nodeCheckboxIndicator: '',
    nodeRenameInput: '',
  },
  variants: {
    // 选中底横向范围（跨件同名轴，与 segment-group / tabs 的 `indicatorFit` 同责）：
    // flush=整行（缺省，含缩进区，贴行边）；indent=避让缩进（从内容区起点起，变量
    // `--tree-offset` 在行上定义，按层自动生效）。轴名避开件级 `indicator` prop（Node 节点）。
    /**
     * 选中底横向范围，控制整行或避让缩进。
     */
    indicatorFit: {
      flush: {},
      indent: {
        nodeIndicator: 'inset-s-(--tree-indentation-offset)',
      },
    },
    // 选中强调级（chakra `variant` 轴同义）：solid=角色实心底，subtle=角色 ui-active
    // 加深档。六 intent × 双 variant 共 12 条组合在 compoundVariants 展开（button.ts
    // 同款全量 intent×variant 矩阵）；本轴只驱动选中色，与 size/rounded
    // 无交互，不列矩阵。选中底归 Indicator 双槽，选中字归行体双槽。
    /**
     * 选中强调级，控制实底或柔和底色。
     */
    variant: { solid: {}, subtle: {} },
    // intent 单轴只留 nodeCheckbox 项色传导（checkbox control 自管选中色，与 variant 无关）
    /**
     * 语义意图，控制复选框与选中态的色系。
     */
    intent: {
      neutral: { nodeCheckbox: checkbox.control({ intent: 'neutral' }) },
      primary: { nodeCheckbox: checkbox.control({ intent: 'primary' }) },
      info: { nodeCheckbox: checkbox.control({ intent: 'info' }) },
      success: { nodeCheckbox: checkbox.control({ intent: 'success' }) },
      warning: { nodeCheckbox: checkbox.control({ intent: 'warning' }) },
      danger: { nodeCheckbox: checkbox.control({ intent: 'danger' }) },
    },
    /**
     * 尺寸，控制字号、行高与缩进步长。
     */
    size: {
      sm: { tree: ['text-sm', '[--tree-padding-block:0.25rem] [--tree-padding-inline:0.5rem]'] },
      md: { tree: ['text-base', '[--tree-padding-block:0.375rem] [--tree-padding-inline:0.625rem]'] },
      lg: { tree: ['text-lg', '[--tree-padding-block:0.5rem] [--tree-padding-inline:0.75rem]'] },
    },
    /**
     * 圆角，控制节点指示器边角。
     */
    rounded: {
      none: { nodeIndicator: 'rounded-none' },
      xs: { nodeIndicator: 'rounded-xs' },
      sm: { nodeIndicator: 'rounded-sm' },
      md: { nodeIndicator: 'rounded-md' },
      lg: { nodeIndicator: 'rounded-lg' },
      xl: { nodeIndicator: 'rounded-xl' },
      full: { nodeIndicator: 'rounded-full' },
    },
  },
  compoundSlots: [
    {
      slots: ['item', 'branchControl'],
      class: [
        depthOffsetVars,
        // `isolate` 建行体 stacking context：Indicator `-z-1` 沉底的生效前提——
        // 无它 Indicator 沉到整树/页面背景之下（relative 不建层叠上下文）。
        'relative isolate flex grow items-center gap-(--tree-item-gap)',
        'cursor-pointer transition-colors select-none',
        // 连续性焦点（方向键逐行）下焦点环必须即时落位：base 只过渡颜色，
        // data-focus 显式再限一次白名单，保持「环不参与过渡」。别收窄成
        // transition-none：会连带杀掉 hover 文字色过渡。
        'data-focus:transition-[color,background-color]',
        // 行体是 Indicator/Trigger/内容的三直子 flex 容器（gap 经变量）：Indicator
        // absolute 不占位，实际间距 = Trigger 与内容之间。IC 范式下内容内排布归
        // IC 根（--item-gap 同值消费，--item-lane 道宽对齐 icon-size）。
        // 缩进 ps 归行体（逐级 --depth 算式），缺道补偿 ps 归 ItemContent 根
        // （组 flag calc）——分属不同元素，不互杀。
        '[--item-gap:var(--tree-item-gap)]',
        '[--item-lane:var(--tree-icon-size)]',
        'py-(--tree-padding-block) ps-(--tree-offset) pe-(--tree-padding-inline)',
        'text-ink-dim not-data-selected:not-disabled:hover:text-ink',
        // selected hover 走 brightness 而非换底：选中底归 Indicator（`-z-1` 沉于内容下），
        // 行体换底盖不住它；filter 作用于子树（Indicator/文字/图标）整行压暗才是可见路径。
        // naked value 92/108 经 v4 handleBareValue 编译（button.ts active 同款先例）。
        // disabled 双形态由 custom-variants.css 的 @custom-variant 统一（:disabled + [data-disabled]）
        // 命名 group/tree-view-node：行指示器 hover 只认本行（隔离外部 group-hover 规则；父子行结构上已分离）
        'group/tree-view-node data-selected:hover:brightness-92 dark:data-selected:hover:brightness-108',
        focusRing.pseudo.default,
        'disabled:dimmed',
      ],
    },
    // nodeCheckbox 树专属 display/size 必须落 compound（intent 变体的 control() 会带
    // 默认 size/md 一起重放，变体晚于 base，放 base 会被反吃）；svg 尺寸在 base 槽用
    // `**:[svg]`（任意后代，:is(.cls *):is(svg)）一条覆盖 direct-child 与
    // NodeCheckboxIndicator 内 svg；与 tree 级 [&_svg] 同特异性，靠本文件扫描序
    // （tree 槽在前、checkbox 槽在后）决胜——挪动两槽相对位置需回归验勾大小
    {
      slots: ['nodeCheckbox'],
      class: 'inline-flex size-(--tree-icon-size)',
    },
  ],
  // variant×intent 字面量矩阵（12 条，button.ts 同款铺开写法）：底染 Indicator 双槽，
  // 字染行体双槽。
  compoundVariants: [
    {
      variant: 'solid',
      intent: 'neutral',
      class: {
        item: 'data-selected:text-on-neutral',
        branchControl: 'data-selected:text-on-neutral',
        nodeIndicator: 'data-selected:bg-neutral',
      },
    },
    {
      variant: 'solid',
      intent: 'primary',
      class: {
        item: 'data-selected:text-on-primary',
        branchControl: 'data-selected:text-on-primary',
        nodeIndicator: 'data-selected:bg-primary',
      },
    },
    {
      variant: 'solid',
      intent: 'info',
      class: {
        item: 'data-selected:text-on-info',
        branchControl: 'data-selected:text-on-info',
        nodeIndicator: 'data-selected:bg-info',
      },
    },
    {
      variant: 'solid',
      intent: 'success',
      class: {
        item: 'data-selected:text-on-success',
        branchControl: 'data-selected:text-on-success',
        nodeIndicator: 'data-selected:bg-success',
      },
    },
    {
      variant: 'solid',
      intent: 'warning',
      class: {
        item: 'data-selected:text-on-warning',
        branchControl: 'data-selected:text-on-warning',
        nodeIndicator: 'data-selected:bg-warning',
      },
    },
    {
      variant: 'solid',
      intent: 'danger',
      class: {
        item: 'data-selected:text-on-danger',
        branchControl: 'data-selected:text-on-danger',
        nodeIndicator: 'data-selected:bg-danger',
      },
    },
    {
      variant: 'subtle',
      intent: 'neutral',
      class: {
        item: 'data-selected:text-ink',
        branchControl: 'data-selected:text-ink',
        nodeIndicator: 'data-selected:bg-ui-active',
      },
    },
    {
      variant: 'subtle',
      intent: 'primary',
      class: {
        item: 'data-selected:text-primary-ink',
        branchControl: 'data-selected:text-primary-ink',
        nodeIndicator: 'data-selected:bg-primary-ui-active',
      },
    },
    {
      variant: 'subtle',
      intent: 'info',
      class: {
        item: 'data-selected:text-info-ink',
        branchControl: 'data-selected:text-info-ink',
        nodeIndicator: 'data-selected:bg-info-ui-active',
      },
    },
    {
      variant: 'subtle',
      intent: 'success',
      class: {
        item: 'data-selected:text-success-ink',
        branchControl: 'data-selected:text-success-ink',
        nodeIndicator: 'data-selected:bg-success-ui-active',
      },
    },
    {
      variant: 'subtle',
      intent: 'warning',
      class: {
        item: 'data-selected:text-warning-ink',
        branchControl: 'data-selected:text-warning-ink',
        nodeIndicator: 'data-selected:bg-warning-ui-active',
      },
    },
    {
      variant: 'subtle',
      intent: 'danger',
      class: {
        item: 'data-selected:text-danger-ink',
        branchControl: 'data-selected:text-danger-ink',
        nodeIndicator: 'data-selected:bg-danger-ui-active',
      },
    },
  ],
})
