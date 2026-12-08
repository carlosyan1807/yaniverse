import { LocaleProvider } from '@ark-ui/react/locale'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect, userEvent, within } from 'storybook/test'

import {
  IconBell,
  IconCircleCheck,
  IconCopy,
  IconDeviceLaptop,
  IconEdit,
  IconMoon,
  IconSettings,
  IconStar,
  IconSun,
  IconTrash,
} from '#/components/icons/index.ts'
import { ItemContent, Kbd, Menu } from '#/components/index.ts'
import { StoryRow, StorySection } from '#/stories/components/index.ts'

const meta = {
  component: Menu,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Menu>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  render: (args) => (
    <Menu {...args}>
      <Menu.Trigger>
        打开菜单
        <Menu.Indicator />
      </Menu.Trigger>
      <Menu.Content className="w-48">
        <Menu.Item value="a">选项一</Menu.Item>
        <Menu.Item value="b">选项二</Menu.Item>
      </Menu.Content>
    </Menu>
  ),
} satisfies Story

/**
 * 混排对齐验收：有 before 道的行定宽占位（before 恒居行首，位置只由 indicatorSide 定），缺道行经组
 * flag 自动补偿，文本左缘对齐；有 after 道（子菜单箭头/尾部对勾）的组，缺道行右缘同样
 * 补偿对齐。裸项专察：无 leading 的首侧对勾（提示音/自动）与无 trailing 的尾侧对勾
 * （预览）——边道位置不受饰件有无影响。行数多，用 sm 密度（32 节奏）验收，顺带 fit 小视口。
 */
export const Selection = {
  name: '选择项混排',
  render: () => {
    const [notifications, setNotifications] = useState(true)
    const [sound, setSound] = useState(false)
    const [test, setTest] = useState(false)
    const [preview, setPreview] = useState(true)
    const [appearance, setAppearance] = useState('light')

    return (
      <Menu size="sm">
        <Menu.Trigger>打开菜单</Menu.Trigger>
        <Menu.Content className="w-56">
          <Menu.CheckboxItem
            value="notifications"
            checked={notifications}
            onCheckedChange={setNotifications}
            leading={<IconBell />}
            description="接收推送通知">
            启用通知
          </Menu.CheckboxItem>
          {/* 前侧裸项：有 before 无 leading——对勾恒居行首，缺的 leading 经 content.ms 就地补 */}
          <Menu.CheckboxItem value="sound" checked={sound} onCheckedChange={setSound}>
            提示音
          </Menu.CheckboxItem>
          <Menu.CheckboxItem value="test" checked={test} onCheckedChange={setTest} asChild>
            <ItemContent before={test ? '√' : undefined}>我是ItemContent</ItemContent>
          </Menu.CheckboxItem>
          <Menu.Separator />
          <Menu.RadioItemGroup value={appearance} onValueChange={({ value }) => setAppearance(value)}>
            <Menu.ItemGroupLabel>外观</Menu.ItemGroupLabel>
            <Menu.RadioItem value="light" leading={<IconSun />}>
              浅色
            </Menu.RadioItem>
            <Menu.RadioItem value="dark" leading={<IconMoon />}>
              深色
            </Menu.RadioItem>
            <Menu.RadioItem value="system" leading={<IconDeviceLaptop />}>
              跟随系统
            </Menu.RadioItem>
            {/* 前侧裸项（radio 版）：同上，对勾居首、文本与图标行对齐 */}
            <Menu.RadioItem value="auto">自动</Menu.RadioItem>
          </Menu.RadioItemGroup>
          <Menu.Separator />
          <Menu.Item value="search" trailing={<Kbd.Group variant="ghost" size="inherit" keyValues={['mod', 'k']} />}>
            搜索
          </Menu.Item>
          {/* 尾侧裸项：有 after 无 trailing——对勾恒贴尾，不受 trailing 有无影响 */}
          <Menu.CheckboxItem value="preview" checked={preview} onCheckedChange={setPreview} indicatorSide="end">
            预览
          </Menu.CheckboxItem>
          <Menu>
            <Menu.TriggerItem>更多选项</Menu.TriggerItem>
            <Menu.Content className="w-48">
              <Menu.Item value="copy" leading={<IconCopy />}>
                复制
              </Menu.Item>
              <Menu.Item value="settings" leading={<IconSettings />}>
                设置
              </Menu.Item>
            </Menu.Content>
          </Menu>
        </Menu.Content>
      </Menu>
    )
  },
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
} satisfies Story

export const Sizes = {
  name: '尺寸',
  parameters: { layout: 'padded' },
  render: () => (
    <StorySection description="sm / md / lg 三档：项内边距 + 行字号联动（32 / 40 / 48 节奏），md 为缺省">
      <StoryRow>
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <SizeDemo key={size} size={size} />
        ))}
      </StoryRow>
    </StorySection>
  ),
} satisfies Story

function SizeDemo({ size }: { size: 'sm' | 'md' | 'lg' }) {
  const [starred, setStarred] = useState(true)

  return (
    <Menu size={size}>
      <Menu.Trigger>{size}</Menu.Trigger>
      <Menu.Content className="w-44">
        <Menu.ItemGroup>
          <Menu.ItemGroupLabel>分组</Menu.ItemGroupLabel>

          <Menu.Item value={`${size}-copy`} leading={<IconCopy />}>
            复制
          </Menu.Item>
          <Menu.CheckboxItem value={`${size}-star`} checked={starred} onCheckedChange={setStarred}>
            收藏
          </Menu.CheckboxItem>
          <Menu.Item value={`${size}-delete`} leading={<IconTrash />} intent="danger">
            删除
          </Menu.Item>
        </Menu.ItemGroup>
      </Menu.Content>
    </Menu>
  )
}

export const Danger = {
  name: '危险意图',
  render: () => (
    <StorySection description="中性菜单内的单个 danger 项 / 整组 danger Content（边框 + 底色 + 分隔线联动）">
      <Menu>
        <Menu.Trigger>打开菜单</Menu.Trigger>
        <Menu.Content className="w-56">
          <Menu.Item value="rename" leading={<IconEdit />}>
            重命名
          </Menu.Item>
          <Menu.Item value="delete" leading={<IconTrash />} intent="danger" description="删除后不可恢复">
            删除
          </Menu.Item>
        </Menu.Content>
      </Menu>
      <Menu intent="danger">
        <Menu.Trigger>危险菜单</Menu.Trigger>
        <Menu.Content className="w-56">
          <Menu.Item value="remove" leading={<IconTrash />}>
            彻底删除
          </Menu.Item>
          <Menu.Separator />
          <Menu.Item value="cancel">取消</Menu.Item>
        </Menu.Content>
      </Menu>
    </StorySection>
  ),
} satisfies Story

export const Indicator = {
  name: '指示器',
  render: () => {
    const [starred, setStarred] = useState(false)
    const [plan, setPlan] = useState('a')
    const [notifications, setNotifications] = useState(true)
    const [sound, setSound] = useState(false)

    return (
      <StoryRow>
        <StorySection title="自定义指示器" description="indicator 仅替换指示元素内容，checked 状态联动由组件固化">
          <Menu>
            <Menu.Trigger>打开菜单</Menu.Trigger>
            <Menu.Content className="w-56">
              <Menu.CheckboxItem
                value="starred"
                checked={starred}
                onCheckedChange={setStarred}
                indicator={<IconStar />}>
                收藏
              </Menu.CheckboxItem>
              <Menu.Separator />
              <Menu.RadioItemGroup value={plan} onValueChange={({ value }) => setPlan(value)}>
                <Menu.ItemGroupLabel>方案</Menu.ItemGroupLabel>
                <Menu.RadioItem value="a" indicator={<IconCircleCheck />}>
                  方案一
                </Menu.RadioItem>
                <Menu.RadioItem value="b" indicator={<IconCircleCheck />}>
                  方案二
                </Menu.RadioItem>
              </Menu.RadioItemGroup>
            </Menu.Content>
          </Menu>
        </StorySection>
        <StorySection title="尾部指示" description="indicatorSide=end 时对勾宿于 after 道，头部零预留">
          <Menu>
            <Menu.Trigger>打开菜单</Menu.Trigger>
            <Menu.Content className="w-56">
              <Menu.CheckboxItem
                value="notifications"
                checked={notifications}
                onCheckedChange={setNotifications}
                indicatorSide="end">
                启用通知
              </Menu.CheckboxItem>
              <Menu.CheckboxItem value="sound" checked={sound} onCheckedChange={setSound} indicatorSide="end">
                提示音
              </Menu.CheckboxItem>
              <Menu.Separator />
              <Menu.Item value="settings" leading={<IconSettings />}>
                设置
              </Menu.Item>
            </Menu.Content>
          </Menu>
        </StorySection>
      </StoryRow>
    )
  },
} satisfies Story

/** asChild 跳过 ItemContent 默认布局（退出边道自动对齐，调用方自理）。覆盖 Item/CheckboxItem/RadioItem 三形态：机器 props（role/data-state/aria-checked）经合并落自定义元素，行为不断；布局自理。 */
export const AsChild = {
  name: 'asChild 自定义内容',
  render: () => {
    const [fav, setFav] = useState(false)
    const [choice, setChoice] = useState('x')

    return (
      <Menu>
        <Menu.Trigger>打开菜单</Menu.Trigger>
        <Menu.Content className="w-56">
          <Menu.Item value="default">默认布局</Menu.Item>
          <Menu.Item value="custom" asChild>
            <div className="flex items-center gap-2">
              <IconStar />
              <div className="flex flex-col">
                <span>自定义布局</span>
                <span className="text-xs text-ink-dim">跳过 ItemContent</span>
              </div>
            </div>
          </Menu.Item>
          <Menu.CheckboxItem value="fav" checked={fav} onCheckedChange={setFav} asChild>
            <div className="flex items-center gap-2">
              {fav ? <IconCircleCheck /> : <IconCircleCheck className="opacity-30" />}
              <span>自定义复选行</span>
            </div>
          </Menu.CheckboxItem>
          <Menu.RadioItemGroup value={choice} onValueChange={({ value }) => setChoice(value)}>
            <Menu.RadioItem value="x" asChild>
              <div className="flex items-center gap-2">
                {choice === 'x' ? <IconSun /> : <IconSun className="opacity-30" />}
                <span>自定义单选行</span>
              </div>
            </Menu.RadioItem>
            <Menu.RadioItem value="y" asChild>
              <div className="flex items-center gap-2">
                {choice === 'y' ? <IconMoon /> : <IconMoon className="opacity-30" />}
                <span>自定义单选行二</span>
              </div>
            </Menu.RadioItem>
          </Menu.RadioItemGroup>
        </Menu.Content>
      </Menu>
    )
  },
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
} satisfies Story

export const AsChildWithArrow = {
  name: 'asChild 自拼箭头',
  render: () => (
    <Menu>
      <Menu.Trigger>打开菜单</Menu.Trigger>
      <Menu.Content asChild>
        <div className="flex w-56 flex-col gap-1 rounded-md border border-edge bg-surface p-1">
          <Menu.Item value="a">菜单项一</Menu.Item>
          <Menu.Item value="b">菜单项二</Menu.Item>
          {/* asChild = 宿主整件替换：内置箭头不渲染，需要就自己放——
              位置由机器给（绝对定位），放哪都行；等价于不传 asChild 时的默认形态 */}
          <Menu.Arrow>
            <Menu.ArrowTip />
          </Menu.Arrow>
        </div>
      </Menu.Content>
    </Menu>
  ),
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
} satisfies Story

export const Disabled = {
  name: '禁用态',
  render: () => {
    const [starred, setStarred] = useState(true)

    return (
      <StorySection description="普通 disabled / checked+disabled / danger+disabled（禁用行仍在 DOM，对齐不受影响）">
        <Menu>
          <Menu.Trigger>打开菜单</Menu.Trigger>
          <Menu.Content className="w-56">
            <Menu.Item value="copy" leading={<IconCopy />}>
              复制
            </Menu.Item>
            <Menu.Item value="paste" leading={<IconEdit />} disabled>
              粘贴（禁用）
            </Menu.Item>
            <Menu.CheckboxItem value="starred" checked={starred} onCheckedChange={setStarred} disabled>
              收藏（选中+禁用）
            </Menu.CheckboxItem>
            <Menu.Separator />
            <Menu.Item value="delete" leading={<IconTrash />} intent="danger" disabled>
              删除（危险+禁用）
            </Menu.Item>
          </Menu.Content>
        </Menu>
      </StorySection>
    )
  },
} satisfies Story

export const NestedSubmenu = {
  name: '深层子菜单',
  render: () => (
    <StorySection description="三层嵌套：每层 Content 的 flag 独立（子菜单 portaled 到 body，互不污染）">
      <Menu>
        <Menu.Trigger>打开菜单</Menu.Trigger>
        <Menu.Content className="w-56">
          <Menu.Item value="new" leading={<IconEdit />}>
            新建
          </Menu.Item>
          <Menu>
            <Menu.TriggerItem leading={<IconSettings />}>偏好设置</Menu.TriggerItem>
            <Menu.Content className="w-52">
              <Menu.CheckboxItem value="sync" checked={false}>
                自动同步
              </Menu.CheckboxItem>
              <Menu>
                <Menu.TriggerItem>主题</Menu.TriggerItem>
                <Menu.Content className="w-44">
                  <Menu.Item value="light" leading={<IconSun />}>
                    浅色
                  </Menu.Item>
                  <Menu.Item value="dark" leading={<IconMoon />}>
                    深色
                  </Menu.Item>
                </Menu.Content>
              </Menu>
            </Menu.Content>
          </Menu>
        </Menu.Content>
      </Menu>
    </StorySection>
  ),
} satisfies Story

/**
 * RTL 验收：LocaleProvider（locale=ar-EG）经 ark locale 上下文把 dir=rtl 注入整棵
 * Menu 机器——content/checkbox/triggerItem 三处 data-part 的 dir 同源翻转；
 * ps/pe + flex 自动镜像，混排组左右翻转后标题仍对齐。
 */
export const Rtl = {
  name: 'RTL 镜像',
  render: () => {
    const [notifications, setNotifications] = useState(true)

    return (
      <StorySection description="LTR 对照 + LocaleProvider 整棵包（手写 dir=rtl 只翻 content，行仍 ltr）">
        <StoryRow>
          <Menu>
            <Menu.Trigger>LTR菜单</Menu.Trigger>
            <Menu.Content className="w-56">
              <Menu.CheckboxItem
                value="ltr-notifications"
                checked={notifications}
                onCheckedChange={setNotifications}
                leading={<IconBell />}>
                启用通知
              </Menu.CheckboxItem>
              <Menu.Item value="ltr-settings" leading={<IconSettings />}>
                设置
              </Menu.Item>
              <Menu.Separator />
              <Menu.Item value="ltr-plain">纯文本项</Menu.Item>
              <Menu>
                <Menu.TriggerItem>更多选项</Menu.TriggerItem>
                <Menu.Content className="w-48">
                  <Menu.Item value="ltr-copy" leading={<IconCopy />}>
                    复制
                  </Menu.Item>
                </Menu.Content>
              </Menu>
            </Menu.Content>
          </Menu>
          <LocaleProvider locale="ar-EG">
            <Menu>
              <Menu.Trigger>RTL菜单</Menu.Trigger>
              <Menu.Content className="w-56">
                <Menu.CheckboxItem
                  value="rtl-notifications"
                  checked={notifications}
                  onCheckedChange={setNotifications}
                  leading={<IconBell />}>
                  启用通知
                </Menu.CheckboxItem>
                <Menu.Item value="rtl-settings" leading={<IconSettings />}>
                  设置
                </Menu.Item>
                <Menu.Separator />
                <Menu.Item value="rtl-plain">纯文本项</Menu.Item>
                <Menu>
                  <Menu.TriggerItem>更多选项</Menu.TriggerItem>
                  <Menu.Content className="w-48">
                    <Menu.Item value="rtl-copy" leading={<IconCopy />}>
                      复制
                    </Menu.Item>
                  </Menu.Content>
                </Menu>
              </Menu.Content>
            </Menu>
          </LocaleProvider>
        </StoryRow>
      </StorySection>
    )
  },
} satisfies Story

export const LongText = {
  name: '长文本截断',
  render: () => (
    <StorySection description="超长标题 truncate + description + trailing kbd（content max-w 不撑破）">
      <Menu>
        <Menu.Trigger>打开菜单</Menu.Trigger>
        <Menu.Content className="w-56">
          <Menu.Item
            value="long"
            leading={<IconCopy />}
            trailing={<Kbd.Group variant="ghost" size="inherit" keyValues={['mod', 'c']} />}
            description="将当前选择写入剪贴板，超长描述同样单行截断">
            这是一段非常长非常长的菜单标题应当单行截断不撑破容器
          </Menu.Item>
          <Menu.Item value="short" leading={<IconSettings />}>
            设置
          </Menu.Item>
        </Menu.Content>
      </Menu>
    </StorySection>
  ),
} satisfies Story

export const ContextMenu = {
  name: '右键菜单',
  render: () => (
    <StorySection description="ContextTrigger 右键区 + 同一套行布局（边道 / 图标 / kbd 对齐）">
      <Menu>
        <Menu.ContextTrigger className="rounded-md border border-seam px-8 py-6 text-sm text-ink-dim">
          右键点击此区域
        </Menu.ContextTrigger>
        <Menu.Content className="w-56">
          <Menu.Item
            value="copy"
            leading={<IconCopy />}
            trailing={<Kbd.Group variant="ghost" size="inherit" keyValues={['mod', 'c']} />}>
            复制
          </Menu.Item>
          <Menu.Item value="rename" leading={<IconEdit />}>
            重命名
          </Menu.Item>
          <Menu.Separator />
          <Menu.Item value="delete" leading={<IconTrash />} intent="danger">
            删除
          </Menu.Item>
        </Menu.Content>
      </Menu>
    </StorySection>
  ),
} satisfies Story
