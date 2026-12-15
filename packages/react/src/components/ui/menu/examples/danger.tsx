import { IconEdit, IconTrash, Menu } from '@yaniverse/react/components'

export default function Example() {
  return (
    <>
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
    </>
  )
}
