import { useId } from 'react'

import type { TooltipProps } from '@yaniverse/react/components'
import { Avatar, Button, Checkbox, Menu, Switch, Tabs, Tooltip } from '@yaniverse/react/components'

function MatrixRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-6">
      <div className="w-36 shrink-0 text-sm text-ink-dim">{label}</div>
      <div className="flex items-center gap-4">{children}</div>
    </div>
  )
}

export default function Example(props: TooltipProps) {
  // Menu 组合行：两台 zag 机器（menu/tooltip）同写一个 trigger 的 `id`，合并必输一家——
  // 输的是 menu 锚点（回退视口原点 = 左上角）。zag 官方解 = 同值 `ids.trigger` 协调（Chakra 同款）。
  // Menu.Item 的 id 形态 = `${menuId}/${value}`，故该行 Menu 显式定 id 以便推导。
  const menuOpenTriggerId = useId()
  const menuDisabledTriggerId = useId()
  const menuItemMenuId = 'tooltip-menu-item-demo'
  return (
    <>
      <MatrixRow label="Button">
        <Tooltip {...props} content="✨提示内容">
          <Button variant="subtle" intent="neutral" disabled>
            关：不弹
          </Button>
        </Tooltip>
        <Tooltip {...props} content="✨提示内容" showWhenDisabled>
          <Button variant="subtle" intent="neutral" disabled>
            开：悬停弹
          </Button>
        </Tooltip>
      </MatrixRow>

      {/* tabIndex 转交 Trigger（经 asChild 落 wrapper）：手动验——Tab 至「亮环」格出环，另一格直接跳过；
          tooltip 随焦开启另需 JS modality 订阅（Ark useFocusVisible，story/应用皆无人挂载，原生 Trigger 同样不开——与 wrapper 无关） */}
      <MatrixRow label="tabIndex 键盘">
        <Tooltip {...props} content="✨提示内容" showWhenDisabled>
          <Button variant="subtle" intent="neutral" disabled>
            无 tabIndex：跳过
          </Button>
        </Tooltip>
        <Tooltip {...props} content="✨提示内容" showWhenDisabled tabIndex={0}>
          <Button variant="subtle" intent="neutral" disabled>
            有 tabIndex：亮环
          </Button>
        </Tooltip>
      </MatrixRow>

      {/* Root disabled 是提示总闸：与 showWhenDisabled 正交，总闸关闭永不开 */}
      <MatrixRow label="Root 总闸">
        <Tooltip {...props} content="✨提示内容" showWhenDisabled disabled>
          <Button variant="subtle" intent="neutral" disabled>
            永不开
          </Button>
        </Tooltip>
      </MatrixRow>

      <MatrixRow label="Tabs 禁用项">
        <Tabs defaultValue="tab1">
          <Tabs.List>
            <Tabs.Trigger value="tab1">标签一</Tabs.Trigger>
            <Tooltip {...props} content="暂无权限" positioning={{ placement: 'top' }}>
              <Tabs.Trigger value="tab2" disabled>
                关：不弹
              </Tabs.Trigger>
            </Tooltip>
            <Tooltip {...props} content="暂无权限" positioning={{ placement: 'top' }} showWhenDisabled>
              <Tabs.Trigger value="tab2" disabled>
                开：悬停弹
              </Tabs.Trigger>
            </Tooltip>
          </Tabs.List>
          <Tabs.Content value="tab1" className="p-3">
            第一屏内容
          </Tabs.Content>
        </Tabs>
      </MatrixRow>

      <MatrixRow label="Checkbox 禁用">
        <Tooltip {...props} content="✨提示内容">
          <Checkbox disabled>关：照弹（aria）</Checkbox>
        </Tooltip>
        <Tooltip {...props} content="✨提示内容" showWhenDisabled>
          <Checkbox disabled>开：照弹（无害）</Checkbox>
        </Tooltip>
      </MatrixRow>

      <MatrixRow label="Switch 禁用">
        <Tooltip {...props} content="✨提示内容">
          <Switch.Root disabled>
            <Switch.Control>
              <Switch.Thumb />
            </Switch.Control>
            <Switch.Label>关：照弹</Switch.Label>
          </Switch.Root>
        </Tooltip>
        <Tooltip {...props} content="✨提示内容" showWhenDisabled>
          <Switch.Root disabled>
            <Switch.Control>
              <Switch.Thumb />
            </Switch.Control>
            <Switch.Label>开：照弹</Switch.Label>
          </Switch.Root>
        </Tooltip>
      </MatrixRow>

      <MatrixRow label="Avatar（普通结合）">
        <Tooltip {...props} content="张三 · 管理员">
          <Avatar fallback="张三" />
        </Tooltip>
      </MatrixRow>

      {/* Chakra 例 2：完全体 Tooltip 包 Menu.Trigger（菜单可正常打开） */}
      <MatrixRow label="Menu.Trigger 组合">
        <Menu ids={{ trigger: menuOpenTriggerId }}>
          <Tooltip
            {...props}
            content="打开操作菜单"
            positioning={{ placement: 'top' }}
            ids={{ trigger: menuOpenTriggerId }}>
            <Menu.Trigger asChild>
              <Button variant="outline">Open</Button>
            </Menu.Trigger>
          </Tooltip>
          <Menu.Content className="w-48 py-1">
            <Menu.Item value="a">选项一</Menu.Item>
            <Menu.Item value="b">选项二</Menu.Item>
          </Menu.Content>
        </Menu>
        <Menu ids={{ trigger: menuDisabledTriggerId }}>
          <Tooltip
            {...props}
            content="菜单不可用"
            positioning={{ placement: 'top' }}
            showWhenDisabled
            ids={{ trigger: menuDisabledTriggerId }}>
            <Menu.Trigger asChild disabled>
              <Button variant="outline" disabled>
                禁用 + 开
              </Button>
            </Menu.Trigger>
          </Tooltip>
          <Menu.Content className="w-48 py-1">
            <Menu.Item value="a">选项一</Menu.Item>
          </Menu.Content>
        </Menu>
      </MatrixRow>

      {/* Chakra 例 1：Menu.Item 包完全体 Tooltip（placement right） */}
      <MatrixRow label="Menu.Item 组合">
        <Menu defaultOpen id={menuItemMenuId}>
          <Menu.Trigger asChild>
            <Button variant="outline">Open</Button>
          </Menu.Trigger>
          <Menu.Content className="w-48 py-1">
            <Tooltip
              {...props}
              content="新建文本文档"
              positioning={{ placement: 'right' }}
              ids={{ trigger: `${menuItemMenuId}/new-txt` }}>
              <Menu.Item value="new-txt" disabled>
                关：照弹（aria）
              </Menu.Item>
            </Tooltip>
            <Tooltip
              {...props}
              content="需要写权限"
              positioning={{ placement: 'right' }}
              showWhenDisabled
              ids={{ trigger: `${menuItemMenuId}/new-file` }}>
              <Menu.Item value="new-file" disabled>
                禁用 + 开
              </Menu.Item>
            </Tooltip>
            <Menu.Item value="new-win">普通项</Menu.Item>
          </Menu.Content>
        </Menu>
      </MatrixRow>
    </>
  )
}
