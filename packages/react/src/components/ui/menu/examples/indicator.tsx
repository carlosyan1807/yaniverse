import { useState } from 'react'

import { IconCircleCheck, IconSettings, IconStar, Menu } from '@yaniverse/react/components'

import { StoryRow, StorySection } from '#/stories/components/index.ts'

export default function Example() {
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
            <Menu.CheckboxItem value="starred" checked={starred} onCheckedChange={setStarred} indicator={<IconStar />}>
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
}
