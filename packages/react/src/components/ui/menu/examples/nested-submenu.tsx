import { IconEdit, IconMoon, IconSettings, IconSun, Menu } from '@yaniverse/react/components'

export default function Example() {
  return (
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
  )
}
