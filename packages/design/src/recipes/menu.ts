import { focusRing, motion, overlay } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type MenuVariantProps = VariantProps<typeof menuRecipe>
export type MenuParts = RecipeParts<typeof menuRecipe>

/**
 * content 自带 p-1，首尾边距无需补偿。
 */

export const menuRecipe = tv({
  defaultVariants: { intent: 'neutral', border: true, itemInset: 'inset', size: 'md' },
  slots: {
    root: '',
    // 边距过窄时，箭头有可能会盖住菜单项的hover高亮区，所以z轴-1
    arrow: [overlay.arrowSize, '-z-1'],
    arrowTip: overlay.arrowBackground,
    content: [
      overlay.zContent,
      overlay.transformOrigin,
      motion.open.fade,
      motion.open.zoom,
      'outline-none select-none',
      'relative max-w-96 min-w-48 p-1',
      'rounded-md shadow-md',
      // 边道组 flag（0/1 开关）：组内任一行有 before/leading/after 道即立 1 缺省 0；
      // CSS 变量继承到各行 ItemContent 根，缺道行经恒等 ps/pe 取值补偿，无道组零预留。
      // 补偿值在行级 calc（道宽 1.25em＝图标约定尺寸，em 基准行列同继承），
      'has-data-item-content-before:[--item-gutter-before:1]',
      'has-data-item-content-leading:[--item-gutter-leading:1]',
      'has-data-item-content-after:[--item-gutter-after:1]',
    ],
    // 右键区（非按钮，无键盘焦点）与菜单项族（键盘态走下方 compoundSlots 的
    // data-highlighted，不画环）不加焦点环
    contextTrigger: '',
    indicator: 'text-ink-dim',
    triggerItem: '',
    // 子菜单 chevron 宿主（customSlots span 占位）：装饰性指示，色调恒比行文低一档
    // （neutral 行文 text-ink-dim / danger 行文 text-danger-ink-dim）；裸图标经
    // currentColor 继承，组件侧零 CSS。镜像是方向逻辑，落默认图标本体。
    triggerItemIndicator: 'text-xs text-ink-dim/60 rtl:*:data-icon-root:-scale-100',
    radioItem: '',
    checkboxItem: '',
    item: '',
    itemGroup: '',
    itemGroupLabel: 'flex min-w-0 items-center gap-2 truncate text-[0.875em] font-bold text-ink-dim',
    // 选中指示宿于 ItemContent 的 before/after 边道（定宽居中由边道承担），本槽只留颜色
    itemIndicator: '',
    itemText: 'flex grow items-center gap-2',
    positioner: '',
    radioItemGroup: '',
    // 分隔线宽由 preflight `hr` 兜底（`border-top-width: 1px`），此处只留距；
    // 线色由下方 intent 的 `border-seam` 系承担。
    separator: 'my-1',
    trigger: ['inline-flex items-center gap-0.5', focusRing.pseudo.default],
  },
  variants: {
    /** 颜色意图，控制菜单表面、边框与文字颜色。 */
    intent: {
      neutral: {
        content: 'border-seam bg-surface',
        arrow: 'text-surface',
        arrowTip: 'border-seam',
        separator: 'border-seam',
        itemIndicator: 'text-ink',
        itemGroupLabel: 'text-ink-dim',
      },
      danger: {
        content: 'border-danger-seam bg-danger-surface',
        arrow: 'text-danger-surface',
        arrowTip: 'border-danger-seam',
        separator: 'border-danger-seam',
        itemIndicator: 'text-danger-ink',
        itemGroupLabel: 'text-danger-ink-dim',
        triggerItemIndicator: 'text-danger-ink-dim/60',
      },
    },
    /** 是否显示菜单内容边框。 */
    border: { true: { content: 'border', arrowTip: 'border-t border-l' } },
    /** 菜单项与内容边缘的贴合方式，控制横向留白。 */
    itemInset: {
      inset: {},
      flush: { content: 'px-0' },
    },
    // 字号：挂 content 单槽、行系 DOM 继承（行类无字号，ItemContent `inherit`
    // 缺省自动跟随；TriggerItem 留在外层 Content 流内故同样继承，无需单挂；
    // portaled 内层 Content 经 MenuVariantContext 透传 size 后重建同值）。
    // 内边距：落 compound 行槽（checkboxItem/radioItem 槽虽 DOM-fake——
    // 真 data-part 全是 item，见 zag anatomy——但 withContext 按槽注类，垫子还得给足；
    // 删槽+生成器重绑 CheckboxItem→item 单独立项，那时再收敛到 item/triggerItem）。
    // 节奏 32/40/48。
    /** 菜单尺寸，控制字号与行内边距。 */
    size: {
      sm: { content: 'text-sm' },
      md: { content: 'text-base' },
      lg: { content: 'text-lg' },
    },
  },
  compoundSlots: [
    {
      slots: ['item', 'checkboxItem', 'radioItem', 'triggerItem'],
      class: ['disabled:dimmed'],
    },
    // 内边距档（行字号已上收 content，此处只留垫子；itemGroupLabel 同组只为对齐行缩进）。
    { size: 'sm', slots: ['item', 'checkboxItem', 'radioItem', 'triggerItem', 'itemGroupLabel'], class: 'p-1.5' },
    { size: 'md', slots: ['item', 'checkboxItem', 'radioItem', 'triggerItem', 'itemGroupLabel'], class: 'p-2' },
    { size: 'lg', slots: ['item', 'checkboxItem', 'radioItem', 'triggerItem', 'itemGroupLabel'], class: 'p-2.5' },
    {
      intent: 'neutral',
      slots: ['item', 'checkboxItem', 'radioItem', 'triggerItem'],
      class: 'text-ink-dim data-highlighted:bg-ui-hover data-highlighted:text-ink',
    },
    {
      intent: 'danger',
      slots: ['item', 'checkboxItem', 'radioItem', 'triggerItem'],
      class: 'text-danger-ink-dim data-highlighted:bg-danger-ui-hover data-highlighted:text-danger-ink',
    },
    { itemInset: 'flush', slots: ['item', 'checkboxItem', 'radioItem', 'triggerItem'], class: 'rounded-none' },
    { itemInset: 'inset', slots: ['item', 'checkboxItem', 'radioItem', 'triggerItem'], class: 'rounded-md' },
  ],
})
