import { useState } from 'react'

import type { DrawerProps } from '@yaniverse/react/components'
import { Drawer } from '@yaniverse/react/components'

const sides = [
  { value: 'start', label: '左侧' },
  { value: 'end', label: '右侧' },
  { value: 'up', label: '顶部' },
  { value: 'down', label: '底部' },
] as const satisfies { value: NonNullable<DrawerProps['swipeDirection']>; label: string }[]

type Side = (typeof sides)[number]['value']

export default function Example(props: DrawerProps) {
  const [side, setSide] = useState<Side>('start')

  return (
    <Drawer {...props} swipeDirection={side}>
      <div className="flex items-center gap-1">
        {sides.map((s) => (
          <Drawer.Trigger
            key={s.value}
            onClick={() => setSide(s.value)}
            className="rounded-md border border-edge px-3 py-1.5">
            {s.label}
          </Drawer.Trigger>
        ))}
      </div>
      <Drawer.Content>
        <Drawer.Title>抽屉标题</Drawer.Title>
        <Drawer.Description>这是抽屉内容区域。</Drawer.Description>
        <Drawer.CloseTrigger>×</Drawer.CloseTrigger>
      </Drawer.Content>
    </Drawer>
  )
}
