import { useState } from 'react'

import {
  IconBell,
  IconCopy,
  IconDeviceLaptop,
  IconMoon,
  IconSettings,
  IconSun,
  ItemContent,
  Kbd,
  Menu,
} from '@yaniverse/react/components'

export default function Example() {
  const [notifications, setNotifications] = useState(true)
  const [sound, setSound] = useState(false)
  const [test, setTest] = useState(false)
  const [preview, setPreview] = useState(true)
  const [appearance, setAppearance] = useState('light')

  return (
    <Menu size="sm">
      <Menu.Trigger>打开菜单</Menu.Trigger>
      <Menu.Content className="w-56">
        <Menu.CheckboxItem
          value="notifications"
          checked={notifications}
          onCheckedChange={setNotifications}
          leading={<IconBell />}
          description="接收推送通知">
          启用通知
        </Menu.CheckboxItem>
        {/* 前侧裸项：有 before 无 leading——对勾恒居行首，缺的 leading 经 content.ms 就地补 */}
        <Menu.CheckboxItem value="sound" checked={sound} onCheckedChange={setSound}>
          提示音
        </Menu.CheckboxItem>
        <Menu.CheckboxItem value="test" checked={test} onCheckedChange={setTest} asChild>
          <ItemContent before={test ? '√' : undefined}>我是ItemContent</ItemContent>
        </Menu.CheckboxItem>
        <Menu.Separator />
        <Menu.RadioItemGroup value={appearance} onValueChange={({ value }) => setAppearance(value)}>
          <Menu.ItemGroupLabel>外观</Menu.ItemGroupLabel>
          <Menu.RadioItem value="light" leading={<IconSun />}>
            浅色
          </Menu.RadioItem>
          <Menu.RadioItem value="dark" leading={<IconMoon />}>
            深色
          </Menu.RadioItem>
          <Menu.RadioItem value="system" leading={<IconDeviceLaptop />}>
            跟随系统
          </Menu.RadioItem>
          {/* 前侧裸项（radio 版）：同上，对勾居首、文本与图标行对齐 */}
          <Menu.RadioItem value="auto">自动</Menu.RadioItem>
        </Menu.RadioItemGroup>
        <Menu.Separator />
        <Menu.Item value="search" trailing={<Kbd.Group variant="ghost" size="inherit" keyValues={['mod', 'k']} />}>
          搜索
        </Menu.Item>
        {/* 尾侧裸项：有 after 无 trailing——对勾恒贴尾，不受 trailing 有无影响 */}
        <Menu.CheckboxItem value="preview" checked={preview} onCheckedChange={setPreview} indicatorSide="end">
          预览
        </Menu.CheckboxItem>
        <Menu>
          <Menu.TriggerItem>更多选项</Menu.TriggerItem>
          <Menu.Content className="w-48">
            <Menu.Item value="copy" leading={<IconCopy />}>
              复制
            </Menu.Item>
            <Menu.Item value="settings" leading={<IconSettings />}>
              设置
            </Menu.Item>
          </Menu.Content>
        </Menu>
      </Menu.Content>
    </Menu>
  )
}
