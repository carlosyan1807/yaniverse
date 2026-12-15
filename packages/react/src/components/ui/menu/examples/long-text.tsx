import { IconCopy, IconSettings, Kbd, Menu } from '@yaniverse/react/components'

export default function Example() {
  return (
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
  )
}
