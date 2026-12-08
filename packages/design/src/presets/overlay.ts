/**
 * dismissible 浮层层级三件套：dialog / drawer / tour / menu / popover / select 等通用。
 *
 * 机制（zag layer 栈）：content 是层级源，写 `base + --layer-index`（层序号由 zag 注入）；
 * backdrop / positioner 消费 zag 从 content 计算值同步来的 `--z-index`（未同步时回落同一 base）。
 * 三类部件共享 `--z-index-overlay` 单一基座，嵌套次序由 `--layer-index` 全权排序——
 * 不同组件类型各用各的 base 会互相打架（ark 官方协议）。
 *
 * 适用边界：仅限注册进 zag layer 栈的 dismissible 浮层。toast（独立叠放栈）、
 * tooltip（恒高于浮层的提示）、floating-panel（自有 stack 机制）不适用，各自维护。
 */
export const zBackdrop = 'z-[calc(var(--z-index,var(--z-index-overlay))-1)]'
export const zPositioner = 'z-(--z-index,var(--z-index-overlay))'
export const zContent = 'z-[calc(var(--z-index-overlay)+var(--layer-index,0))]'
/**
 * popper 系浮层箭头原子件（zag 契约：`--arrow-size` / `--arrow-background` 由 recipe
 * 提供，ArrowTip 的 background 与 floating 元素的 `--transform-origin` 由 zag 写入，
 * 见 @zag-js/popper middleware/get-styles）。
 *
 * 只抽形状不抽颜色：arrow 的 `text-*`（经 currentColor 透给 tip 背景）与 tip 边框色
 * 各耦合在组件自己的 intent 轴上（跟随自家 content 的背景/边框色，浮层统一
 * surface/edge），不收字面完整版。尺寸统一 `--spacing(2)`（= 0.5rem）。
 */
export const transformOrigin = 'origin-(--transform-origin)'
export const arrowSize = '[--arrow-size:--spacing(2)]'
export const arrowBackground = '[--arrow-background:currentColor]'
export const arrowTipBorder = 'border-t border-l'
