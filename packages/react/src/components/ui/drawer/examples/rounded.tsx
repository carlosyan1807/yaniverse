import { useState } from 'react'

import { drawerRecipe } from '@yaniverse/design/recipes'
import type { DrawerProps } from '@yaniverse/react/components'
import { Drawer, SegmentGroup } from '@yaniverse/react/components'

import { getKeys } from '#/stories/utils.ts'

const roundedOptions = getKeys(drawerRecipe.variants.rounded)

const sides = [
  { value: 'start', label: '左侧' },
  { value: 'end', label: '右侧' },
  { value: 'up', label: '顶部' },
  { value: 'down', label: '底部' },
] as const satisfies { value: NonNullable<DrawerProps['swipeDirection']>; label: string }[]

export default function Example(props: DrawerProps) {
  const [rounded, setRounded] = useState<(typeof roundedOptions)[number]>('md')
  const [swipeDirection, setSwipeDirection] = useState<DrawerProps['swipeDirection']>('start')

  return (
    <Drawer {...props} swipeDirection={swipeDirection} rounded={rounded}>
      <div>
        <SegmentGroup
          value={swipeDirection}
          onValueChange={(e) => setSwipeDirection((e.value ?? 'start') as NonNullable<DrawerProps['swipeDirection']>)}>
          <SegmentGroup.List>
            {sides.map((s) => (
              <SegmentGroup.Item key={s.value} value={s.value}>
                <SegmentGroup.ItemText>{s.label}</SegmentGroup.ItemText>
              </SegmentGroup.Item>
            ))}
          </SegmentGroup.List>
        </SegmentGroup>
      </div>
      <div className="flex items-center gap-1">
        {roundedOptions.map((s) => (
          <Drawer.Trigger key={s} onClick={() => setRounded(s)} className="rounded-md border border-edge px-3 py-1.5">
            {s}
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
