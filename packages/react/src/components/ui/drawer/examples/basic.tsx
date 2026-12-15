import type { DrawerProps } from '@yaniverse/react/components'
import { Drawer } from '@yaniverse/react/components'

export default function Example(props: DrawerProps) {
  return (
    <Drawer {...props}>
      <Drawer.Trigger className="rounded-md border border-edge px-3 py-1.5">打开抽屉</Drawer.Trigger>
      <Drawer.Content positioner={{ className: 'justify-end' }} className="h-full w-80 gap-2 p-6">
        <Drawer.Title>抽屉标题</Drawer.Title>
        <Drawer.Description>这是抽屉内容区域。</Drawer.Description>
        <Drawer.CloseTrigger>×</Drawer.CloseTrigger>
      </Drawer.Content>
    </Drawer>
  )
}
