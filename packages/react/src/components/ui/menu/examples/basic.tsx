import type { MenuProps } from '@yaniverse/react/components'
import { Menu } from '@yaniverse/react/components'

export default function Example(props: MenuProps) {
  return (
    <Menu {...props}>
      <Menu.Trigger>
        打开菜单
        <Menu.Indicator />
      </Menu.Trigger>
      <Menu.Content className="w-48">
        <Menu.Item value="a">选项一</Menu.Item>
        <Menu.Item value="b">选项二</Menu.Item>
      </Menu.Content>
    </Menu>
  )
}
