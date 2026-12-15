import { IconCopy, IconEdit, IconTrash, Kbd, Menu } from '@yaniverse/react/components'

export default function Example() {
  return (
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
  )
}
