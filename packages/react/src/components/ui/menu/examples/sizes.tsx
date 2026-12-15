import { useState } from 'react'

import { IconCopy, IconTrash, Menu } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'

export default function Example() {
  return (
    <StoryRow>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <SizeDemo key={size} size={size} />
      ))}
    </StoryRow>
  )
}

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
