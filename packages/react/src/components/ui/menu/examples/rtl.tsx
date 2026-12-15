import { LocaleProvider } from '@ark-ui/react/locale'
import { useState } from 'react'

import { IconBell, IconCopy, IconSettings, Menu } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'

export default function Example() {
  const [notifications, setNotifications] = useState(true)

  return (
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
  )
}
