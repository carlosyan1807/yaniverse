import { useState } from 'react'

import { IconCopy, IconEdit, IconTrash, Menu } from '@yaniverse/react/components'

export default function Example() {
  const [starred, setStarred] = useState(true)

  return (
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
  )
}
