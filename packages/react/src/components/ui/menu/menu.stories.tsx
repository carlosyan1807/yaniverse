import { expect, userEvent, within } from 'storybook/test'

import { Menu } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import AsChildExample from './examples/as-child.tsx'
import AsChildWithArrowExample from './examples/as-child-with-arrow.tsx'
import BasicExample from './examples/basic.tsx'
import ContextMenuExample from './examples/context-menu.tsx'
import DangerExample from './examples/danger.tsx'
import DisabledExample from './examples/disabled.tsx'
import IndicatorExample from './examples/indicator.tsx'
import LongTextExample from './examples/long-text.tsx'
import NestedSubmenuExample from './examples/nested-submenu.tsx'
import RtlExample from './examples/rtl.tsx'
import SelectionExample from './examples/selection.tsx'
import SizesExample from './examples/sizes.tsx'

const meta = preview.meta({
  component: Menu,
})

export const Basic = meta.story({ render: BasicExample })
/**
 * 混排对齐验收：有 before 道的行定宽占位（before 恒居行首，位置只由 indicatorSide 定），缺道行经组
 * flag 自动补偿，文本左缘对齐；有 after 道（子菜单箭头/尾部对勾）的组，缺道行右缘同样
 * 补偿对齐。裸项专察：无 leading 的首侧对勾（提示音/自动）与无 trailing 的尾侧对勾
 * （预览）——边道位置不受饰件有无影响。行数多，用 sm 密度（32 节奏）验收，顺带 fit 小视口。
 */
export const Selection = meta.story({
  render: SelectionExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // 字号挂 content 单槽、行系 DOM 继承（MenuVariantContext 只透传 variant 给
    // portaled 内层 Content，TriggerItem 留在外层 Content 流内故同样继承）：
    // 行类无字号，断言落在 Content 上；嵌套裸 <Menu> 经透传得同 size，
    // 而非 recipe 缺省 md。Content 经 Portal 落 body（canvasElement 域外），故用 document 域断言。
    await userEvent.click(canvas.getByText('打开菜单'))
    const body = within(document.body)
    // 外层 Content 得 sm（行/触发项经 DOM 继承同值；data-scope="menu" 限定，
    // 同名字符串也落在 ItemContent 的 content 槽里——scope 不同）
    const content = (await body.findByText('更多选项')).closest('[data-scope="menu"][data-part="content"]')
    await expect(content?.className).toContain('text-sm')
    // 内层 Content 经 MenuVariantContext 透传 size="sm" 同值
    const triggerRow = (await body.findByText('更多选项')).closest('[data-part="trigger-item"]')
    await userEvent.hover(triggerRow as Element)
    const innerContent = await body.findByText('复制')
    await expect(innerContent.closest('[data-scope="menu"][data-part="content"]')?.className).toContain('text-sm')
  },
})
export const Sizes = meta.story({ render: SizesExample, parameters: { layout: 'padded' } })
export const Danger = meta.story({ render: DangerExample })
export const Indicator = meta.story({ render: IndicatorExample })
/** asChild 跳过 ItemContent 默认布局（退出边道自动对齐，调用方自理）。覆盖 Item/CheckboxItem/RadioItem 三形态：机器 props（role/data-state/aria-checked）经合并落自定义元素，行为不断；布局自理。 */
export const AsChild = meta.story({
  render: AsChildExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByText('打开菜单'))
    // Content 经 Portal 落 body（canvasElement 域外），用 document 域断言
    const body = within(document.body)
    // asChild 复选行：点击翻转 checked（机器 onCheckedChange 经合并生效），data-state 跟随
    const favRow = await body.findByText('自定义复选行')
    await expect(favRow.closest('[role="menuitemcheckbox"]')).toHaveAttribute('aria-checked', 'false')
    await userEvent.click(favRow)
    await expect(favRow.closest('[role="menuitemcheckbox"]')).toHaveAttribute('aria-checked', 'true')
    // 单选行跟随切换（受控 checked 驱动图标显隐，肉眼可辨选中态；radio 选中即关菜单，
    // 交互断言只验初态，翻转由受控 state 保证——与 checkbox 同合并链路）
    const radioX = await body.findByText('自定义单选行')
    await expect(radioX.closest('[role="menuitemradio"]')).toHaveAttribute('aria-checked', 'true')
    const radioY = await body.findByText('自定义单选行二')
    await expect(radioY.closest('[role="menuitemradio"]')).toHaveAttribute('aria-checked', 'false')
  },
})
export const AsChildWithArrow = meta.story({
  render: AsChildWithArrowExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByText('打开菜单'))
    // Content 经 Portal 落 body：拿宿主（自拼 div）与其中的箭头
    const body = within(document.body)
    const host = (await body.findByText('菜单项一')).closest('[data-scope="menu"][data-part="content"]')
    await expect(host).not.toBeNull()
    await expect(host?.querySelector('[data-scope="menu"][data-part="arrow"]')).not.toBeNull()
    await expect(host?.querySelector('[data-scope="menu"][data-part="arrow-tip"]')).not.toBeNull()
  },
})
export const Disabled = meta.story({ render: DisabledExample })
export const NestedSubmenu = meta.story({ render: NestedSubmenuExample })
/**
 * RTL 验收：LocaleProvider（locale=ar-EG）经 ark locale 上下文把 dir=rtl 注入整棵
 * Menu 机器——content/checkbox/triggerItem 三处 data-part 的 dir 同源翻转；
 * ps/pe + flex 自动镜像，混排组左右翻转后标题仍对齐。
 */
export const Rtl = meta.story({ render: RtlExample })
export const LongText = meta.story({ render: LongTextExample })
export const ContextMenu = meta.story({ render: ContextMenuExample })
