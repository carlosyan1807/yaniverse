import { useState } from 'react'

import { IconCircleCheck, IconMoon, IconStar, IconSun, Menu } from '@yaniverse/react/components'

export default function Example() {
  const [fav, setFav] = useState(false)
  const [choice, setChoice] = useState('x')

  return (
    <Menu>
      <Menu.Trigger>打开菜单</Menu.Trigger>
      <Menu.Content className="w-56">
        <Menu.Item value="default">默认布局</Menu.Item>
        <Menu.Item value="custom" asChild>
          <div className="flex items-center gap-2">
            <IconStar />
            <div className="flex flex-col">
              <span>自定义布局</span>
              <span className="text-xs text-ink-dim">跳过 ItemContent</span>
            </div>
          </div>
        </Menu.Item>
        <Menu.CheckboxItem value="fav" checked={fav} onCheckedChange={setFav} asChild>
          <div className="flex items-center gap-2">
            {fav ? <IconCircleCheck /> : <IconCircleCheck className="opacity-30" />}
            <span>自定义复选行</span>
          </div>
        </Menu.CheckboxItem>
        <Menu.RadioItemGroup value={choice} onValueChange={({ value }) => setChoice(value)}>
          <Menu.RadioItem value="x" asChild>
            <div className="flex items-center gap-2">
              {choice === 'x' ? <IconSun /> : <IconSun className="opacity-30" />}
              <span>自定义单选行</span>
            </div>
          </Menu.RadioItem>
          <Menu.RadioItem value="y" asChild>
            <div className="flex items-center gap-2">
              {choice === 'y' ? <IconMoon /> : <IconMoon className="opacity-30" />}
              <span>自定义单选行二</span>
            </div>
          </Menu.RadioItem>
        </Menu.RadioItemGroup>
      </Menu.Content>
    </Menu>
  )
}
